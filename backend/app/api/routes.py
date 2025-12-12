from fastapi import APIRouter

from app.api import auth
from app.api import expenses

router = APIRouter()

router.include_router(auth.router)
router.include_router(expenses.router)