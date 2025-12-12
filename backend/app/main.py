from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database.session import engine
from app.database.base import Base
from app.models.user import User
from app.models.expense import Expense
from app.api.routes import router


app = FastAPI()

Base.metadata.create_all(bind=engine)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router)


@app.on_event("startup")
def announce():
    print("\n==============================================")
    print(" 🚀 Backend is running!")
    print(" 📌 Open API docs here: http://localhost:8000/docs")
    print(" 📌 Your app is ready to accept requests.")
    print("==============================================\n")