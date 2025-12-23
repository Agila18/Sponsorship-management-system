from sqlalchemy import Column, Integer, String, DateTime, Enum
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base
import enum


class SponsorStatus(enum.Enum):
    """Enum for sponsor status."""
    Active = "Active"
    Inactive = "Inactive"
    Pending = "Pending"


class Sponsor(Base):
    """Sponsor model for managing sponsor information."""
    
    __tablename__ = "sponsors"
    
    sponsor_id = Column(Integer, primary_key=True, autoincrement=True)
    name = Column(String, nullable=False)
    industry = Column(String, nullable=False)
    contact_person = Column(String, nullable=False)
    email = Column(String, unique=True, nullable=False)
    phone = Column(String, nullable=False)
    address = Column(String, nullable=False)
    created_date = Column(DateTime, default=func.now())
    status = Column(Enum(SponsorStatus), default=SponsorStatus.Active)
    
    # Relationships
    contracts = relationship("Contract", back_populates="sponsor", cascade="all, delete-orphan")
    
    def __repr__(self):
        return f"<Sponsor(sponsor_id={self.sponsor_id}, name='{self.name}', status='{self.status}')>"
