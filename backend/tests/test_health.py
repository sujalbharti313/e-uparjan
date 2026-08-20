# ============================================================
# e-Uparjan Sprint 6 — Health Check Tests
# ============================================================


def test_health_check(client):
    r = client.get("/api/v1/health")
    assert r.status_code == 200
    body = r.json()
    assert "status" in body
    assert "api" in body


def test_root(client):
    r = client.get("/")
    assert r.status_code == 200
    assert "docs" in r.json()
