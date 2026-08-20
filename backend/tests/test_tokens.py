# ============================================================
# e-Uparjan Sprint 6 — Token State Transition Tests
# ============================================================

from app.models.enums import TokenStatus, VALID_TOKEN_TRANSITIONS


def test_valid_token_transitions():
    """Verify the state machine definition is correct."""
    assert TokenStatus.COMPLETED not in VALID_TOKEN_TRANSITIONS[TokenStatus.GENERATED]
    assert TokenStatus.WAITING in VALID_TOKEN_TRANSITIONS[TokenStatus.GENERATED]
    assert TokenStatus.CALLED in VALID_TOKEN_TRANSITIONS[TokenStatus.WAITING]
    assert TokenStatus.IN_PROGRESS in VALID_TOKEN_TRANSITIONS[TokenStatus.CALLED]
    assert TokenStatus.COMPLETED in VALID_TOKEN_TRANSITIONS[TokenStatus.IN_PROGRESS]
    assert len(VALID_TOKEN_TRANSITIONS[TokenStatus.COMPLETED]) == 0


def test_token_list_empty(client):
    r = client.get("/api/v1/tokens")
    assert r.status_code == 200
    assert "data" in r.json()


def test_procurement_list_empty(client):
    r = client.get("/api/v1/procurement")
    assert r.status_code == 200
    assert "data" in r.json()


def test_schedules_list_empty(client):
    r = client.get("/api/v1/schedules")
    assert r.status_code == 200
    assert "data" in r.json()
