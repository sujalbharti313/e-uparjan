# ============================================================
# e-Uparjan Sprint 8 — End-to-End Integration Test
#
# Tests the complete lifecycle:
#   Register → Preferred Centres → AI Scheduling → Accept →
#   Schedule Created → Token → Arrival → Queue →
#   Procurement → Completion → Notifications → Audit Logs
#
# All test data is fictional. No real personal information.
# Uses SQLite in-memory via conftest.py fixtures.
# ============================================================

import pytest
from datetime import date, timedelta
from app.models.orm import (
    Farmer, ProcurementSchedule, Token, QueueRecord,
    ProcurementTransaction, Notification, AuditLog,
    ProcurementCapacity,
)
from app.models.enums import (
    ScheduleStatus, TokenStatus, QueueStatus, TransactionStatus,
    AssignmentSource, ArrivalStatus,
)


# ─── Shared fixture data ──────────────────────────────────────

PRIMARY_DATE = "2026-08-15"

CENTRE_PAYLOAD = {
    "centre_code": "INT-TEST-001",
    "centre_name": "Integration Test Centre",
    "district":    "Bhopal",
    "tehsil":      "Bhopal City",
    "address":     "Test Address, Bhopal",
    "operational_status": "ACTIVE",
}

FARMER_PAYLOAD_BASE = {
    "full_name":    "Integration Test Farmer",
    "father_name":  "Integration Father",
    "gender":       "MALE",
    "date_of_birth":"1980-01-01T00:00:00",
    "district":     "Bhopal",
    "tehsil":       "Bhopal City",
    "village":      "Test Village",
    "address":      "Test Address",
    "land": {
        "survey_number":   "KH/INT/001",
        "land_area":       "3.5",
        "ownership_type":  "SELF_OWNED",
        "irrigation_type": "CANAL",
        "district":        "Bhopal",
        "tehsil":          "Bhopal City",
        "village":         "Test Village",
    },
    "crop": {
        "crop_name":          "Wheat",
        "season":             "RABI",
        "cultivated_area":    "3.5",
        "estimated_quantity": "3.5",
    },
}


# ─── Step 1: Create centre with capacity ──────────────────────

def _create_centre_with_capacity(client, db_session):
    """Create a centre and add capacity records for the test dates."""
    r = client.post("/api/v1/centres", json=CENTRE_PAYLOAD)
    assert r.status_code == 201, f"Centre creation failed: {r.text}"
    centre_id = r.json()["data"]["id"]

    # Add capacity for primary + buffer days
    from app.utils.id_gen import new_id
    from datetime import date
    primary = date(2026, 8, 15)
    for delta in range(3):
        d = primary + timedelta(days=delta)
        cap = ProcurementCapacity(
            id=new_id(),
            centre_id=centre_id,
            date=d,
            total_capacity=150,
            reserved_capacity=0,
            allocated_capacity=20,
            utilized_capacity=5,
            remaining_capacity=125,
            capacity_status="NORMAL",
        )
        db_session.add(cap)
    db_session.commit()
    return centre_id


# ─── Step 2: Register farmer with preferred centres ───────────

def _register_farmer(client, centre_id, mobile):
    payload = {
        **FARMER_PAYLOAD_BASE,
        "mobile_number": mobile,
        "preferred_centres": [
            {"centre_id": centre_id, "priority": 1},
        ],
    }
    r = client.post("/api/v1/farmers", json=payload)
    assert r.status_code == 201, f"Farmer creation failed: {r.text}"
    return r.json()["data"]


# ─── Full lifecycle test ─────────────────────────────────────

class TestEndToEndLifecycle:

    def test_01_create_centre(self, client, db_session):
        """Step 1: Centre exists with capacity."""
        centre_id = _create_centre_with_capacity(client, db_session)
        assert centre_id

    def test_02_register_farmer(self, client, db_session):
        """Step 2: Farmer registers with preferred centres."""
        centre_id = _create_centre_with_capacity(client, db_session)
        farmer    = _register_farmer(client, centre_id, "9800001001")
        assert farmer["registration_id"].startswith("EU-")
        assert farmer["full_name"] == "Integration Test Farmer"

    def test_03_preferred_centres_stored(self, client, db_session):
        """Step 3: Preferred centres are stored and retrievable."""
        centre_id = _create_centre_with_capacity(client, db_session)
        farmer    = _register_farmer(client, centre_id, "9800001002")
        farmer_id = farmer["id"]

        r = client.get(f"/api/v1/farmers/{farmer_id}/preferred-centres")
        assert r.status_code == 200
        prefs = r.json()["data"]
        assert len(prefs) == 1
        assert prefs[0]["priority"] == 1
        assert prefs[0]["centre_id"] == centre_id

    def test_04_ai_simulation_reads_real_data(self, client, db_session):
        """Step 4: AI engine reads real DB data and returns recommendation."""
        centre_id = _create_centre_with_capacity(client, db_session)
        farmer    = _register_farmer(client, centre_id, "9800001003")
        farmer_id = farmer["id"]

        r = client.post("/api/v1/ai/scheduling/simulate", json={
            "farmer_id":   farmer_id,
            "primary_date": PRIMARY_DATE,
        })
        assert r.status_code == 200
        rec = r.json()["data"]["recommendation"]
        assert rec["farmer_id"] == farmer_id
        assert "candidate_analysis" in rec
        assert "rejected_candidates" in rec
        assert "disclaimer" in rec
        # Simulation — must NOT modify DB
        schedules = db_session.query(ProcurementSchedule).filter_by(farmer_id=farmer_id).all()
        assert len(schedules) == 0, "Simulation must not create a schedule"

    def test_05_accept_recommendation_creates_schedule(self, client, db_session):
        """Step 5: Accepting recommendation creates schedule + updates capacity."""
        centre_id = _create_centre_with_capacity(client, db_session)
        farmer    = _register_farmer(client, centre_id, "9800001004")
        farmer_id = farmer["id"]

        # Accept via workflow endpoint
        r = client.post("/api/v1/workflow/accept-recommendation", json={
            "farmer_id":   farmer_id,
            "primary_date": PRIMARY_DATE,
        })
        assert r.status_code == 201, f"Accept failed: {r.text}"
        body = r.json()["data"]
        assert body["schedule_status"] == "ASSIGNED"
        assert body["assignment_source"] == "AI"
        assert body["centre_name"] == "Integration Test Centre"

        # Verify schedule in DB
        schedules = db_session.query(ProcurementSchedule).filter_by(farmer_id=farmer_id).all()
        assert len(schedules) == 1
        s = schedules[0]
        assert s.schedule_status == ScheduleStatus.ASSIGNED
        assert s.assignment_source == AssignmentSource.AI

    def test_06_capacity_updated_after_acceptance(self, client, db_session):
        """Step 6: Centre capacity is reduced after schedule acceptance."""
        centre_id = _create_centre_with_capacity(client, db_session)
        farmer    = _register_farmer(client, centre_id, "9800001005")
        farmer_id = farmer["id"]

        # Get capacity before
        cap_before = db_session.query(ProcurementCapacity).filter_by(
            centre_id=centre_id,
        ).first()
        remaining_before = cap_before.remaining_capacity

        client.post("/api/v1/workflow/accept-recommendation", json={
            "farmer_id": farmer_id, "primary_date": PRIMARY_DATE,
        })
        db_session.expire_all()

        cap_after = db_session.query(ProcurementCapacity).filter_by(
            centre_id=centre_id,
        ).first()
        assert cap_after.remaining_capacity < remaining_before, \
            "Remaining capacity should decrease after schedule acceptance"
        assert cap_after.remaining_capacity >= 0, "Remaining capacity must not go negative"

    def test_07_notification_created_on_acceptance(self, client, db_session):
        """Step 7: Farmer notification is created when schedule is accepted."""
        centre_id = _create_centre_with_capacity(client, db_session)
        farmer    = _register_farmer(client, centre_id, "9800001006")
        farmer_id = farmer["id"]

        client.post("/api/v1/workflow/accept-recommendation", json={
            "farmer_id": farmer_id, "primary_date": PRIMARY_DATE,
        })

        notifs = db_session.query(Notification).filter_by(farmer_id=farmer_id).all()
        assert len(notifs) > 0
        titles = [n.title for n in notifs]
        assert any("Schedule" in t for t in titles), f"Expected schedule notification, got: {titles}"

    def test_08_audit_log_on_acceptance(self, client, db_session):
        """Step 8: Audit log is written when recommendation is accepted."""
        centre_id = _create_centre_with_capacity(client, db_session)
        farmer    = _register_farmer(client, centre_id, "9800001007")
        farmer_id = farmer["id"]

        client.post("/api/v1/workflow/accept-recommendation", json={
            "farmer_id": farmer_id, "primary_date": PRIMARY_DATE,
        })

        logs = db_session.query(AuditLog).filter_by(action="AI_SCHEDULE_ASSIGNED").all()
        assert len(logs) > 0

    def test_09_generate_token_for_assigned_schedule(self, client, db_session):
        """Step 9: Token is generated for an assigned schedule."""
        centre_id = _create_centre_with_capacity(client, db_session)
        farmer    = _register_farmer(client, centre_id, "9800001008")
        farmer_id = farmer["id"]

        accept_r = client.post("/api/v1/workflow/accept-recommendation", json={
            "farmer_id": farmer_id, "primary_date": PRIMARY_DATE,
        })
        schedule_id = accept_r.json()["data"]["schedule_id"]

        token_r = client.post(f"/api/v1/workflow/generate-token/{schedule_id}")
        assert token_r.status_code == 201, f"Token generation failed: {token_r.text}"
        token_data = token_r.json()["data"]
        assert token_data["token_status"] == "GENERATED"
        assert token_data["token_number"].startswith("TKN-")

    def test_10_mark_arrived(self, client, db_session):
        """Step 10: Farmer arrival is recorded."""
        centre_id = _create_centre_with_capacity(client, db_session)
        farmer    = _register_farmer(client, centre_id, "9800001009")
        farmer_id = farmer["id"]

        accept_r = client.post("/api/v1/workflow/accept-recommendation", json={
            "farmer_id": farmer_id, "primary_date": PRIMARY_DATE,
        })
        schedule_id = accept_r.json()["data"]["schedule_id"]
        token_r  = client.post(f"/api/v1/workflow/generate-token/{schedule_id}")
        token_id = token_r.json()["data"]["token_id"]

        arrive_r = client.post(f"/api/v1/workflow/mark-arrived/{token_id}", json={
            "token_id": token_id,
        })
        assert arrive_r.status_code == 200
        body = arrive_r.json()["data"]
        assert body["token_status"] == "WAITING"
        assert body["arrival_status"] == "ARRIVED"

    def test_11_complete_lifecycle(self, client, db_session):
        """Step 11: Full lifecycle — register → accept → token → arrive → call → start → complete."""
        centre_id = _create_centre_with_capacity(client, db_session)
        farmer    = _register_farmer(client, centre_id, "9800001010")
        farmer_id = farmer["id"]

        # Accept
        accept_r     = client.post("/api/v1/workflow/accept-recommendation", json={"farmer_id": farmer_id, "primary_date": PRIMARY_DATE})
        assert accept_r.status_code == 201
        schedule_id = accept_r.json()["data"]["schedule_id"]

        # Token
        tok_r    = client.post(f"/api/v1/workflow/generate-token/{schedule_id}")
        assert tok_r.status_code == 201
        token_id = tok_r.json()["data"]["token_id"]

        # Arrive
        arr_r = client.post(f"/api/v1/workflow/mark-arrived/{token_id}", json={"token_id": token_id})
        assert arr_r.status_code == 200

        # Call
        call_r = client.post(f"/api/v1/workflow/call-token/{token_id}", json={"token_id": token_id})
        assert call_r.status_code == 200
        assert call_r.json()["data"]["token_status"] == "CALLED"

        # Start
        start_r = client.post("/api/v1/workflow/start-procurement", json={
            "token_id": token_id, "schedule_id": schedule_id,
        })
        assert start_r.status_code == 201
        txn_id = start_r.json()["data"]["transaction_id"]

        # Complete
        comp_r = client.post("/api/v1/workflow/complete-procurement", json={
            "token_id": token_id, "schedule_id": schedule_id,
            "transaction_id": txn_id, "quantity_mt": 3.5,
        })
        assert comp_r.status_code == 200
        body = comp_r.json()["data"]
        assert body["transaction_status"] == "COMPLETED"
        assert body["token_status"]       == "COMPLETED"
        assert body["schedule_status"]    == "COMPLETED"
        assert float(body["quantity_mt"]) == 3.5

        # Verify farmer lifecycle
        life_r = client.get(f"/api/v1/workflow/farmer-lifecycle/{farmer_id}")
        assert life_r.status_code == 200
        lifecycle = life_r.json()["data"]
        assert lifecycle["schedule"]["status"]   == "COMPLETED"
        assert lifecycle["token"]["status"]      == "COMPLETED"
        assert lifecycle["procurement"]["status"] == "COMPLETED"

    def test_12_reject_recommendation(self, client, db_session):
        """Step 12: Rejected recommendation does not create a schedule."""
        centre_id = _create_centre_with_capacity(client, db_session)
        farmer    = _register_farmer(client, centre_id, "9800001011")
        farmer_id = farmer["id"]

        r = client.post("/api/v1/workflow/reject-recommendation", json={
            "farmer_id": farmer_id, "primary_date": PRIMARY_DATE,
            "reason": "Testing rejection",
        })
        assert r.status_code == 200
        schedules = db_session.query(ProcurementSchedule).filter_by(farmer_id=farmer_id).all()
        assert len(schedules) == 0, "Rejection must not create a schedule"

    def test_13_duplicate_acceptance_rejected(self, client, db_session):
        """Step 13: A second acceptance for same farmer+date is rejected."""
        centre_id = _create_centre_with_capacity(client, db_session)
        farmer    = _register_farmer(client, centre_id, "9800001012")
        farmer_id = farmer["id"]

        r1 = client.post("/api/v1/workflow/accept-recommendation", json={"farmer_id": farmer_id, "primary_date": PRIMARY_DATE})
        assert r1.status_code == 201

        r2 = client.post("/api/v1/workflow/accept-recommendation", json={"farmer_id": farmer_id, "primary_date": PRIMARY_DATE})
        assert r2.status_code in (400, 422), "Duplicate acceptance should be rejected"

    def test_14_government_dashboard_uses_live_data(self, client):
        """Step 14: Government dashboard summary returns real counts."""
        r = client.get("/api/v1/dashboard/government/summary")
        assert r.status_code == 200
        data = r.json()["data"]
        assert "total_farmers"   in data
        assert "total_centres"   in data
        assert "total_schedules" in data
        assert isinstance(data["total_farmers"], int)

    def test_15_farmer_dashboard_api(self, client, db_session):
        """Step 15: Farmer dashboard API returns correct data."""
        centre_id = _create_centre_with_capacity(client, db_session)
        farmer    = _register_farmer(client, centre_id, "9800001013")
        farmer_id = farmer["id"]

        r = client.get(f"/api/v1/dashboard/farmer/{farmer_id}")
        assert r.status_code == 200
        data = r.json()["data"]
        assert data["registration_id"].startswith("EU-")
        assert data["crop_name"] == "Wheat"
        assert len(data["preferred_centres"]) == 1

    def test_16_registrations_endpoint(self, client, db_session):
        """Step 16: POST /registrations (Sprint 8 route) works end-to-end."""
        centre_id = _create_centre_with_capacity(client, db_session)
        payload   = {
            **FARMER_PAYLOAD_BASE,
            "mobile_number":      "9800001014",
            "preferred_centres":  [{"centre_id": centre_id, "priority": 1}],
        }
        r = client.post("/api/v1/registrations", json=payload)
        assert r.status_code == 201
        assert r.json()["data"]["registration_id"].startswith("EU-")

        # Verify notification was created
        farmer_id = r.json()["data"]["id"]
        notifs = db_session.query(Notification).filter_by(farmer_id=farmer_id).all()
        assert len(notifs) >= 1
