from pydantic import BaseModel, field_validator, ConfigDict
from typing import Optional, List
from datetime import date
from decimal import Decimal
from app.models.contract import PaymentStatus
from app.schemas.payment import PaymentResponse


class ContractBase(BaseModel):
    """Base schema for Contract with common fields."""
    sponsor_id: int
    match_id: int
    contract_date: date
    amount: Decimal
    terms: Optional[str] = None


class ContractCreate(ContractBase):
    """Schema for creating a new contract."""
    
    @field_validator('amount')
    @classmethod
    def validate_amount(cls, v):
        """Validate amount is greater than 0."""
        if v <= 0:
            raise ValueError('Contract amount must be greater than 0')
        return v
    
    @field_validator('sponsor_id', 'match_id')
    @classmethod
    def validate_ids(cls, v):
        """Validate IDs are positive."""
        if v <= 0:
            raise ValueError('ID must be a positive integer')
        return v


class ContractUpdate(BaseModel):
    """Schema for updating an existing contract."""
    sponsor_id: Optional[int] = None
    match_id: Optional[int] = None
    contract_date: Optional[date] = None
    amount: Optional[Decimal] = None
    terms: Optional[str] = None
    payment_status: Optional[PaymentStatus] = None
    
    @field_validator('amount')
    @classmethod
    def validate_amount(cls, v):
        """Validate amount is greater than 0 if provided."""
        if v is not None and v <= 0:
            raise ValueError('Contract amount must be greater than 0')
        return v
    
    @field_validator('sponsor_id', 'match_id')
    @classmethod
    def validate_ids(cls, v):
        """Validate IDs are positive if provided."""
        if v is not None and v <= 0:
            raise ValueError('ID must be a positive integer')
        return v


class SponsorDetail(BaseModel):
    """Nested schema for sponsor details in contract response."""
    sponsor_id: int
    name: str
    industry: str
    email: str
    
    model_config = ConfigDict(from_attributes=True)


class MatchDetail(BaseModel):
    """Nested schema for match details in contract response."""
    match_id: int
    sport_type: str
    teams_involved: str
    match_date: date
    venue: str
    
    model_config = ConfigDict(from_attributes=True)


class ContractResponse(ContractBase):
    """Schema for contract response."""
    contract_id: int
    payment_status: PaymentStatus
    sponsor: Optional[SponsorDetail] = None
    match: Optional[MatchDetail] = None
    
    model_config = ConfigDict(from_attributes=True)


class ContractWithPayments(ContractResponse):
    """Schema for contract response with payments."""
    payments: List[PaymentResponse] = []
    
    model_config = ConfigDict(from_attributes=True)
