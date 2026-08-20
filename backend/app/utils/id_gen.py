# ============================================================
# e-Uparjan Sprint 6 — ID Generation Utilities
# ============================================================

import uuid
import random
import string
from datetime import datetime


def new_id() -> str:
    """Generate a CUID-style unique ID compatible with Prisma."""
    return str(uuid.uuid4()).replace("-", "")[:25]


def generate_registration_id() -> str:
    """Generate an e-Uparjan registration ID: EU-YYYY-XXXXXXXX"""
    year = datetime.now().year
    suffix = "".join(random.choices(string.ascii_uppercase + string.digits, k=8))
    return f"EU-{year}-{suffix}"


def generate_token_number() -> str:
    """Generate a procurement token number: TKN-XXXX"""
    num = random.randint(1000, 9999)
    return f"TKN-{num:04d}"
