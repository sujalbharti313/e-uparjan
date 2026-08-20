# ============================================================
# e-Uparjan Sprint 6 — Dashboard API Tests
# ============================================================


def test_government_dashboard_summary(client):
    r = client.get("/api/v1/dashboard/government/summary")
    assert r.status_code == 200
    body = r.json()
    assert body["success"] is True
    data = body["data"]
    assert "total_farmers" in data
    assert "total_centres" in data
    assert "total_schedules" in data
    assert "season" in data


def test_centre_dashboard_not_found(client):
    r = client.get("/api/v1/dashboard/centre/nonexistent-id/summary")
    assert r.status_code == 404


def test_farmer_dashboard_not_found(client):
    r = client.get("/api/v1/dashboard/farmer/nonexistent-id")
    assert r.status_code == 404


def test_farmer_dashboard_found(client):
    # Create farmer first
    from tests.test_farmers import FARMER_PAYLOAD
    create_r = client.post("/api/v1/farmers", json={
        **FARMER_PAYLOAD, "mobile_number": "9800000055"
    })
    farmer_id = create_r.json()["data"]["id"]

    r = client.get(f"/api/v1/dashboard/farmer/{farmer_id}")
    assert r.status_code == 200
    body = r.json()
    assert body["success"] is True
    assert body["data"]["registration_id"] is not None
