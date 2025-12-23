from sqlalchemy import Column, Integer, Date, Numeric, Text, Enum, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base
import enum


class PaymentStatus(enum.Enum):
    """Enum for payment status."""
    Pending = "Pending"
    Paid = "Paid"
    Partial = "Partial"
    Cancelled = "Cancelled"


class Contract(Base):
    """Contract model for managing sponsorship contracts between sponsors and matches."""
    
    __tablename__ = "contracts"
    
    contract_id = Column(Integer, primary_key=True, autoincrement=True)
    sponsor_id = Column(Integer, ForeignKey("sponsors.sponsor_id", ondelete="CASCADE"), nullable=False)
    match_id = Column(Integer, ForeignKey("matches.match_id", ondelete="CASCADE"), nullable=False)
    contract_date = Column(Date, nullable=False)
    amount = Column(Numeric(10, 2), nullable=False)
    payment_status = Column(Enum(PaymentStatus), default=PaymentStatus.Pending)
    terms = Column(Text, nullable=True)
    
    # Relationships
    sponsor = relationship("Sponsor", back_populates="contracts")
    match = relationship("Match", back_populates="contracts")
    payments = relationship("Payment", back_populates="contract", cascade="all, delete-orphan")
    
    def __repr__(self):
        return f"<Contract(contract_id={self.contract_id}, sponsor_id={self.sponsor_id}, amount={self.amount}, status='{self.payment_status}')>"
