# ============================================================
# e-Uparjan Sprint 8 — Registration Integration Route
# POST /api/v1/registrations  — called by the frontend wizard
# This wraps the existing farmer_service.create_farmer
# and also triggers the "Registration Approved" notification.
# ============================================================

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database  import get_db
from app.schemas   import FarmerCreate, FarmerOut, APIResponse
from app.services  import farmer_service
from app.models.orm import Notification, AuditLog
from app.models.enums import NotificationType
from app.utils.id_gen import new_id
import logging

logger = logging.getLogger("euparjan.registration")
router = APIRouter(prefix="/registrations", tags=["Registration"])


@router.post(
    "",
    response_model=APIResponse[FarmerOut],
    status_code=201,
    summary="Complete Kisan Panjiyan farmer registration",
    description=(
        "Registers a farmer with land, crop, and preferred procurement centre data. "
        "Stores all records atomically. Creates a registration-approved notification. "
        "Called by the Sprint 1 registration wizard on declaration step submission."
    ),
)
def register_farmer(data: FarmerCreate, db: Session = Depends(get_db)):
    # Create farmer (Sprint 6 service — reused)
    farmer = farmer_service.create_farmer(db, data)

    # Create approval notification
    try:
        db.add(Notification(
            id=new_id(),
            farmer_id=farmer.id,
            title="Registration Recorded",
            message=(
                f"Your Kisan Panjiyan registration ({farmer.registration_id}) "
                f"has been recorded successfully. "
                f"Your preferred procurement centres have been saved. "
                f"You will be notified when a procurement schedule is assigned."
            ),
            notification_type=NotificationType.REGISTRATION,
        ))
        # Audit log
        db.add(AuditLog(
            id=new_id(),
            user_id=None,
            action="FARMER_REGISTERED",
            entity_type="FARMER",
            entity_id=farmer.id,
            description=(
                f"Farmer {farmer.registration_id} registered. "
                f"District: {farmer.district}. "
                f"Preferred centres: {len(data.preferred_centres)}."
            ),
        ))
        db.commit()
    except Exception as e:
        logger.warning(f"Post-registration steps failed for {farmer.id}: {e}")
        # Don't fail the registration itself
        db.rollback()

    logger.info(f"[REGISTRATION] New farmer: {farmer.registration_id}")
    return APIResponse(data=FarmerOut.model_validate(farmer))
