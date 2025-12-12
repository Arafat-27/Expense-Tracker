from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    app_name: str = "Expense Tracker API"

    database_url: str = "sqlite:///./expense.db"

    secret_key: str = "CHANGE_ME_SUPER_SECRET"
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 30

    backend_cors_origins: List[str] = [
        "http://localhost:3000",
        "http://localhost:5173",
    ]

    class Config:
        env_file = ".env"


settings = Settings()