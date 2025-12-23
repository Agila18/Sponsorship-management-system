from pydantic import BaseModel, field_validator, EmailStr, ConfigDict
from typing import Optional, List
from datetime import datetime
from app.models.sponsor import SponsorStatus
import re
from app.schemas.contract import ContractResponse


class SponsorBase(BaseModel):
    """Base schema for Sponsor with common fields."""
    name: str
    industry: str
    contact_person: str
    email: EmailStr
    phone: str
    address: str


class SponsorCreate(SponsorBase):
    """Schema for creating a new sponsor."""
    status: Optional[SponsorStatus] = SponsorStatus.Active
    
    @field_validator('email')
    @classmethod
    def validate_email_format(cls, v):
        """Validate email format."""
        if not v or '@' not in v:
            raise ValueError('Invalid email format')
        return v.lower()
    
    @field_validator('phone')
    @classmethod
    def validate_phone(cls, v):
        """Validate phone number has at least 10 digits."""
        # Remove non-digit characters
        digits = re.sub(r'\D', '', v)
        if len(digits) < 10:
            raise ValueError('Phone number must contain at least 10 digits')
        return v
    
    @field_validator('name', 'industry', 'contact_person', 'address')
    @classmethod
    def validate_not_empty(cls, v):
        """Validate fields are not empty."""
        if not v or not v.strip():
            raise ValueError('Field cannot be empty')
        return v.strip()


class SponsorUpdate(BaseModel):
    """Schema for updating an existing sponsor."""
    name: Optional[str] = None
    industry: Optional[str] = None
    contact_person: Optional[str] = None
    email: Optional[EmailStr] = None
    phone: Optional[str] = None
    address: Optional[str] = None
    status: Optional[SponsorStatus] = None
    
    @field_validator('email')
    @classmethod
    def validate_email_format(cls, v):
        """Validate email format if provided."""
        if v:
            return v.lower()
        return v
    
    @field_validator('phone')
    @classmethod
    def validate_phone(cls, v):
        """Validate phone number if provided."""
        if v:
            digits = re.sub(r'\D', '', v)
            if len(digits) < 10:
                raise ValueError('Phone number must contain at least 10 digits')
        return v


class SponsorResponse(SponsorBase):
    """Schema for sponsor response."""
    sponsor_id: int
    created_date: datetime
    status: SponsorStatus
    
    model_config = ConfigDict(from_attributes=True)


class SponsorWithContracts(SponsorResponse):
    """Schema for sponsor response with contracts."""
    contracts: List[ContractResponse] = []
    
    model_config = ConfigDict(from_attributes=True)
