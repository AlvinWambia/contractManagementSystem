
from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker
from dotenv import load_dotenv
import os

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


ALLOWED_TABLES = ["organizations", "organization_members", "organization_settings"]

def fetch_table(db, table_name):
    if table_name not in ALLOWED_TABLES:
        raise ValueError("Access denied")
    # WARNING: table_name should be validated to prevent SQL injection!
    query = text(f"SELECT * FROM {table_name} LIMIT 100")
    result = db.execute(query)
    return [dict(row) for row in result]