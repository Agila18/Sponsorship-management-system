from sqlalchemy import Column, Integer, String, Date, Enum
from sqlalchemy.orm import relationship
from app.database import Base
import enum


class MatchStatus(enum.Enum):
    """Enum for match status."""
    Scheduled = "Scheduled"
    Ongoing = "Ongoing"
    Completed = "Completed"
    Cancelled = "Cancelled"


class Match(Base):
    """Match model for managing sports match information."""
    
    __tablename__ = "matches"
    
    match_id = Column(Integer, primary_key=True, autoincrement=True)
    sport_type = Column(String, nullable=False)
    teams_involved = Column(String, nullable=False)
    match_date = Column(Date, nullable=False)
    venue = Column(String, nullable=False)
    match_status = Column(Enum(MatchStatus), default=MatchStatus.Scheduled)
    estimated_audience = Column(Integer, nullable=True)
    
    # Relationships
    contracts = relationship("Contract", back_populates="match", cascade="all, delete-orphan")
    
    def __repr__(self):
        return f"<Match(match_id={self.match_id}, sport_type='{self.sport_type}', status='{self.match_status}')>"
