# ============================================================
# e-Uparjan Sprint 6 — FastAPI Application Entry Point
# ============================================================

import logging
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.config import settings
from app.api.routes.health        import router as health_router
from app.api.routes.farmers       import router as farmers_router
from app.api.routes.centres       import router as centres_router
from app.api.routes.schedules     import (schedules_router, tokens_router,
                                           queue_router, procurement_router,
                                           centre_queue_router)
from app.api.routes.notifications import router as notifications_router
from app.api.routes.dashboard     import router as dashboard_router
from app.api.routes.ai_scheduling import router as ai_router
from app.api.routes.workflow      import router as workflow_router
from app.api.routes.registrations import router as registrations_router

# ─── Logging ─────────────────────────────────────────────────

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s",
)
logger = logging.getLogger("euparjan")

# ─── App ─────────────────────────────────────────────────────

app = FastAPI(
    title       = settings.APP_NAME,
    version     = settings.APP_VERSION,
    description = (
        "e-Uparjan Backend API — AI-Based Intelligent Procurement Scheduling "
        "and Capacity Optimization Decision Support System.\n\n"
        "**Sprint 6** — Backend API & Database Integration.\n\n"
        "⚠️ AI scheduling engine is NOT implemented here. See Sprint 7."
    ),
    docs_url    = "/docs",
    redoc_url   = "/redoc",
    openapi_url = "/openapi.json",
)

# ─── CORS ─────────────────────────────────────────────────────

app.add_middleware(
    CORSMiddleware,
    allow_origins    = settings.cors_origins_list,
    allow_credentials= True,
    allow_methods    = ["*"],
    allow_headers    = ["*"],
)

# ─── Global error handler ────────────────────────────────────

@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    logger.error(f"Unhandled exception: {exc}", exc_info=True)
    return JSONResponse(
        status_code=500,
        content={
            "success": False,
            "error":   {"code": "INTERNAL_ERROR", "message": "An unexpected error occurred."},
        },
    )

# ─── Register routers ────────────────────────────────────────

API_V1 = "/api/v1"

app.include_router(health_router,        prefix=API_V1)
app.include_router(farmers_router,       prefix=API_V1)
app.include_router(centres_router,       prefix=API_V1)
app.include_router(schedules_router,     prefix=API_V1)
app.include_router(tokens_router,        prefix=API_V1)
app.include_router(queue_router,         prefix=API_V1)
app.include_router(procurement_router,   prefix=API_V1)
app.include_router(centre_queue_router,  prefix=API_V1)
app.include_router(notifications_router, prefix=API_V1)
app.include_router(dashboard_router,     prefix=API_V1)
app.include_router(ai_router,            prefix=API_V1)
app.include_router(workflow_router,      prefix=API_V1)
app.include_router(registrations_router, prefix=API_V1)

# ─── Startup ─────────────────────────────────────────────────

@app.on_event("startup")
async def startup():
    logger.info(f"🚀  {settings.APP_NAME} {settings.APP_VERSION} starting...")
    logger.info(f"    CORS origins: {settings.cors_origins_list}")
    logger.info(f"    Docs: http://{settings.API_HOST}:{settings.API_PORT}/docs")
    logger.info("    ⚠️   AI scheduling engine ACTIVE — Sprint 7 deterministic decision-support engine.")


@app.on_event("shutdown")
async def shutdown():
    logger.info("👋  Server shutting down.")


# ─── Root ────────────────────────────────────────────────────

@app.get("/", include_in_schema=False)
def root():
    return {
        "name":    settings.APP_NAME,
        "version": settings.APP_VERSION,
        "docs":    "/docs",
        "health":  "/api/v1/health",
    }
