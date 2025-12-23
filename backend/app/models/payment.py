from sqlalchemy import Column, Integer, Date, Numeric, String, Enum, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base
import enum


class PaymentMethod(enum.Enum):
    """Enum for payment methods."""
    BankTransfer = "Bank Transfer"
    CreditCard = "Credit Card"
    Check = "Check"
    Online = "Online"


class Payment(Base):
    """Payment model for managing individual payments against contracts."""
    
    __tablename__ = "payments"
    
    payment_id = Column(Integer, primary_key=True, autoincrement=True)
    contract_id = Column(Integer, ForeignKey("contracts.contract_id", ondelete="CASCADE"), nullable=False)
    payment_date = Column(Date, nullable=False)
    amount = Column(Numeric(10, 2), nullable=False)
    payment_method = Column(Enum(PaymentMethod), nullable=False)
    transaction_reference = Column(String, unique=True, nullable=False)
    
    # Relationships
    contract = relationship("Contract", back_populates="payments")
    
    def __repr__(self):
        return f"<Payment(payment_id={self.payment_id}, contract_id={self.contract_id}, amount={self.amount}, method='{self.payment_method}')>"
