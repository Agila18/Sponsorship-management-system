from pydantic import BaseModel, field_validator, ConfigDict
from typing import Optional, List
from datetime import date
from app.models.match import MatchStatus
# Import ContractResponse for type hinting, but use forward reference or conditional import if circular
from app.schemas.contract import ContractResponse


class MatchBase(BaseModel):
    """Base schema for Match with common fields."""
    sport_type: str
    teams_involved: str
    match_date: date
    venue: str
    estimated_audience: Optional[int] = None


class MatchCreate(MatchBase):
    """Schema for creating a new match."""
    
    @field_validator('match_date')
    @classmethod
    def validate_match_date(cls, v):
        """Validate match date is not in the past."""
        if v < date.today():
            raise ValueError('Match date cannot be in the past')
        return v
    
    @field_validator('sport_type', 'teams_involved', 'venue')
    @classmethod
    def validate_not_empty(cls, v):
        """Validate fields are not empty."""
        if not v or not v.strip():
            raise ValueError('Field cannot be empty')
        return v.strip()
    
    @field_validator('estimated_audience')
    @classmethod
    def validate_audience(cls, v):
        """Validate estimated audience is positive if provided."""
        if v is not None and v < 0:
            raise ValueError('Estimated audience cannot be negative')
        return v


class MatchUpdate(BaseModel):
    """Schema for updating an existing match."""
    sport_type: Optional[str] = None
    teams_involved: Optional[str] = None
    match_date: Optional[date] = None
    venue: Optional[str] = None
    estimated_audience: Optional[int] = None
    match_status: Optional[MatchStatus] = None
    
    @field_validator('match_date')
    @classmethod
    def validate_match_date(cls, v):
        """Validate match date is not in the past if provided."""
        if v and v < date.today():
            raise ValueError('Match date cannot be in the past')
        return v
    
    @field_validator('estimated_audience')
    @classmethod
    def validate_audience(cls, v):
        """Validate estimated audience is positive if provided."""
        if v is not None and v < 0:
            raise ValueError('Estimated audience cannot be negative')
        return v


class MatchResponse(MatchBase):
    """Schema for match response."""
    match_id: int
    match_status: MatchStatus
    
    model_config = ConfigDict(from_attributes=True)


class MatchWithContracts(MatchResponse):
    """Schema for match response with contracts."""
    contracts: List[ContractResponse] = []
    
    model_config = ConfigDict(from_attributes=True)
