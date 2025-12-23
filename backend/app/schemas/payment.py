from pydantic import BaseModel, field_validator, ConfigDict, Field
from typing import Optional
from datetime import date
from decimal import Decimal
from app.models.payment import PaymentMethod
from app.utils import generate_transaction_reference


class PaymentBase(BaseModel):
    """Base schema for Payment with common fields."""
    contract_id: int
    payment_date: date
    amount: Decimal
    payment_method: PaymentMethod


class PaymentCreate(PaymentBase):
    """Schema for creating a new payment."""
    # Use default_factory to generate transaction reference if not provided
    transaction_reference: str = Field(default_factory=generate_transaction_reference)
    
    @field_validator('amount')
    @classmethod
    def validate_amount(cls, v):
        """Validate amount is greater than 0."""
        if v <= 0:
            raise ValueError('Payment amount must be greater than 0')
        return v
    
    @field_validator('contract_id')
    @classmethod
    def validate_contract_id(cls, v):
        """Validate contract ID is positive."""
        if v <= 0:
            raise ValueError('Contract ID must be a positive integer')
        return v
    
    @field_validator('payment_date')
    @classmethod
    def validate_payment_date(cls, v):
        """Validate payment date is not in the future."""
        if v > date.today():
            raise ValueError('Payment date cannot be in the future')
        return v


class PaymentUpdate(BaseModel):
    """Schema for updating an existing payment."""
    contract_id: Optional[int] = None
    payment_date: Optional[date] = None
    amount: Optional[Decimal] = None
    payment_method: Optional[PaymentMethod] = None
    
    @field_validator('amount')
    @classmethod
    def validate_amount(cls, v):
        """Validate amount is greater than 0 if provided."""
        if v is not None and v <= 0:
            raise ValueError('Payment amount must be greater than 0')
        return v
    
    @field_validator('contract_id')
    @classmethod
    def validate_contract_id(cls, v):
        """Validate contract ID is positive if provided."""
        if v is not None and v <= 0:
            raise ValueError('Contract ID must be a positive integer')
        return v
    
    @field_validator('payment_date')
    @classmethod
    def validate_payment_date(cls, v):
        """Validate payment date is not in the future if provided."""
        if v and v > date.today():
            raise ValueError('Payment date cannot be in the future')
        return v


class ContractDetail(BaseModel):
    """Nested schema for contract details in payment response."""
    contract_id: int
    sponsor_id: int
    match_id: int
    amount: Decimal
    payment_status: str
    
    model_config = ConfigDict(from_attributes=True)


class PaymentResponse(PaymentBase):
    """Schema for payment response."""
    payment_id: int
    transaction_reference: str
    contract: Optional[ContractDetail] = None
    
    model_config = ConfigDict(from_attributes=True)
