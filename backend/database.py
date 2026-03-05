from sqlalchemy import create_engine, Column, Integer, String, Float, DateTime
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from datetime import datetime

DATABASE_URL = "sqlite:///./database.db"

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

# 🧩 Feedback Table
class Feedback(Base):
    __tablename__ = "feedback"
    id = Column(Integer, primary_key=True, index=True)
    message = Column(String, nullable=False)
    timestamp = Column(DateTime, default=datetime.utcnow)

# 🧩 Manual Input Table
class ManualInput(Base):
    __tablename__ = "manual_input"
    id = Column(Integer, primary_key=True, index=True)
    text = Column(String, nullable=False)
    sentiment = Column(String)
    confidence = Column(Float)
    timestamp = Column(DateTime, default=datetime.utcnow)

# 🧩 CSV Analysis Table
class CSVAnalysis(Base):
    __tablename__ = "csv_analysis"
    id = Column(Integer, primary_key=True, index=True)
    filename = Column(String)
    positive = Column(Integer)
    negative = Column(Integer)
    neutral = Column(Integer)
    timestamp = Column(DateTime, default=datetime.utcnow)

# Initialize tables
Base.metadata.create_all(bind=engine)
