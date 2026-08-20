# ============================================================
# e-Uparjan Sprint 6 — Farmer API Tests
# All test data is fictional demonstration data.
# ============================================================

import pytest
from datetime import datetime


FARMER_PAYLOAD = {
    "full_name":    "Test Farmer Demo",
    "father_name":  "Test Father Demo",
    "gender":       "MALE",
    "date_of_birth":"1980-06-15T00:00:00",
    "mobile_number":"9800000099",
    "district":     "Bhopal",
    "tehsil":       "Bhopal City",
    "village":      "Demo Village",
    "address":      "Demo Address, Bhopal",
    "land": {
        "survey_number":   "KH/TEST/001",
        "land_area":       "2.5",
        "ownership_type":  "SELF_OWNED",
        "irrigation_type": "CANAL",
        "district":        "Bhopal",
        "tehsil":          "Bhopal City",
        "village":         "Demo Village",
    },
    "crop": {
        "crop_name":          "Wheat",
        "season":             "RABI",
        "cultivated_area":    "2.5",
        "estimated_quantity": "2.5",
    },
    "preferred_centres": [],
}


def test_list_farmers_empty(client):
    r = client.get("/api/v1/farmers")
    assert r.status_code == 200
    body = r.json()
    assert "data" in body
    assert isinstance(body["data"], list)


def test_create_farmer(client):
    r = client.post("/api/v1/farmers", json=FARMER_PAYLOAD)
    assert r.status_code == 201
    body = r.json()
    assert body["success"] is True
    assert "registration_id" in body["data"]
    assert body["data"]["full_name"] == "Test Farmer Demo"


def test_create_farmer_duplicate_mobile(client):
    # First creation should succeed
    client.post("/api/v1/farmers", json=FARMER_PAYLOAD)
    # Second with same mobile should fail
    r = client.post("/api/v1/farmers", json=FARMER_PAYLOAD)
    assert r.status_code == 409


def test_create_farmer_invalid_mobile(client):
    bad = {**FARMER_PAYLOAD, "mobile_number": "1234567890"}  # invalid — starts with 1
    r = client.post("/api/v1/farmers", json=bad)
    assert r.status_code == 422


def test_get_farmer(client):
    # Create first
    create_r = client.post("/api/v1/farmers", json={
        **FARMER_PAYLOAD,
        "mobile_number": "9800000088",
    })
    farmer_id = create_r.json()["data"]["id"]

    r = client.get(f"/api/v1/farmers/{farmer_id}")
    assert r.status_code == 200
    body = r.json()
    assert body["data"]["id"] == farmer_id


def test_get_farmer_not_found(client):
    r = client.get("/api/v1/farmers/nonexistent-id")
    assert r.status_code == 404


def test_update_farmer(client):
    create_r = client.post("/api/v1/farmers", json={
        **FARMER_PAYLOAD,
        "mobile_number": "9800000077",
    })
    farmer_id = create_r.json()["data"]["id"]

    r = client.put(f"/api/v1/farmers/{farmer_id}", json={"full_name": "Updated Name"})
    assert r.status_code == 200
    assert r.json()["data"]["full_name"] == "Updated Name"
