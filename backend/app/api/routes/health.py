# ============================================================
# e-Uparjan Sprint 6 — Health Check Route
# ============================================================

from fastapi import APIRouter
from app.database import check_db_connection

router = APIRouter(prefix="/health", tags=["Health"])


@router.get("", summary="Health check")
def health_check():
    db_ok = check_db_connection()
    return {
        "status":   "ok" if db_ok else "degraded",
        "database": "connected" if db_ok else "unreachable",
        "api":      "e-Uparjan API v1",
    }
