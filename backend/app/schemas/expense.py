from datetime import date, datetime
from typing import Optional
from pydantic import BaseModel, Field

class ExpenseBase(BaseModel):
    title: str = Field(..., max_length=255)
    amount: float = Field(..., gt=0)
    category: str = Field(..., max_length=100)
    date: date
    currency: str = Field(..., max_length=10)  # ⭐ NEW
    description: Optional[str] = None

class ExpenseCreate(ExpenseBase):
    pass

class ExpenseUpdate(BaseModel):
    title: Optional[str] = None
    amount: Optional[float] = None
    category: Optional[str] = None
    date: Optional[date] = None
    currency: Optional[str] = None  # ⭐ NEW
    description: Optional[str] = None

class ExpenseOut(ExpenseBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True