# ============================================================
# e-Uparjan Sprint 6 — Centre API Tests
# ============================================================

CENTRE_PAYLOAD = {
    "centre_code":        "TEST-001",
    "centre_name":        "Test Procurement Centre",
    "district":           "Bhopal",
    "tehsil":             "Bhopal City",
    "address":            "Test Address, Bhopal",
    "contact_number":     "0755-000-0000",
    "operational_status": "ACTIVE",
}


def test_list_centres_empty(client):
    r = client.get("/api/v1/centres")
    assert r.status_code == 200
    assert "data" in r.json()


def test_create_centre(client):
    r = client.post("/api/v1/centres", json=CENTRE_PAYLOAD)
    assert r.status_code == 201
    body = r.json()
    assert body["success"] is True
    assert body["data"]["centre_code"] == "TEST-001"


def test_create_centre_duplicate(client):
    client.post("/api/v1/centres", json=CENTRE_PAYLOAD)
    r = client.post("/api/v1/centres", json=CENTRE_PAYLOAD)
    assert r.status_code == 409


def test_get_centre(client):
    create_r = client.post("/api/v1/centres", json={
        **CENTRE_PAYLOAD, "centre_code": "TEST-002"
    })
    centre_id = create_r.json()["data"]["id"]
    r = client.get(f"/api/v1/centres/{centre_id}")
    assert r.status_code == 200
    assert r.json()["data"]["id"] == centre_id


def test_get_centre_not_found(client):
    r = client.get("/api/v1/centres/nonexistent-id")
    assert r.status_code == 404


def test_get_capacity_for_centre(client):
    create_r = client.post("/api/v1/centres", json={
        **CENTRE_PAYLOAD, "centre_code": "TEST-003"
    })
    centre_id = create_r.json()["data"]["id"]
    r = client.get(f"/api/v1/centres/{centre_id}/capacity")
    assert r.status_code == 200
    assert r.json()["data"] == []
