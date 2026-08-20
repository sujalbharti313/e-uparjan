# ============================================================
# e-Uparjan Sprint 6 — Common Pydantic Schemas
# ============================================================

from pydantic import BaseModel
from typing import TypeVar, Generic, Optional, Any

DataT = TypeVar("DataT")


class APIResponse(BaseModel, Generic[DataT]):
    success: bool = True
    data:    Optional[DataT] = None

    class Config:
        from_attributes = True


class APIError(BaseModel):
    success: bool = False
    error: dict


class PaginationMeta(BaseModel):
    page:        int
    page_size:   int
    total:       int
    total_pages: int


class PaginatedResponse(BaseModel, Generic[DataT]):
    success: bool = True
    data:    list[DataT]
    meta:    PaginationMeta
