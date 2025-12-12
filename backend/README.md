# Expense Tracker Backend

A modern FastAPI-based backend for tracking personal expenses with user authentication and CRUD operations.
Features

🔐 JWT-based authentication
👤 User registration and login
💰 Full CRUD operations for expenses
🗄️ SQLite database with SQLAlchemy ORM
🔒 Password hashing with bcrypt
💱 Multi-currency support
🚀 Fast and async with FastAPI

Tech Stack

FastAPI - Modern web framework
SQLAlchemy - SQL toolkit and ORM
Pydantic - Data validation
Python-Jose - JWT tokens
Passlib - Password hashing
Uvicorn - ASGI server

Prerequisites

Python 3.11 or higher
pip (Python package manager)

Installation

Clone the repository

bash   cd backend

Create virtual environment

bash   python -m venv venv

Activate virtual environment

Windows:


bash     venv\Scripts\activate

Mac/Linux:

bash     source venv/bin/activate

Install dependencies

bash   pip install -r requirements.txt

Start the development server:
bashuvicorn main:app --reload
The API will be available at http://localhost:8000

Author
Abdullah