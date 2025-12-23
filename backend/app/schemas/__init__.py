"""
Pydantic schemas for request/response validation.
This module exports all schemas for the Sponsorship Management System.
"""

from app.schemas.sponsor import (
    SponsorBase,
    SponsorCreate,
    SponsorUpdate,
    SponsorResponse,
    SponsorWithContracts
)
from app.schemas.match import (
    MatchBase,
    MatchCreate,
    MatchUpdate,
    MatchResponse,
    MatchWithContracts
)
from app.schemas.contract import (
    ContractBase,
    ContractCreate,
    ContractUpdate,
    ContractResponse,
    ContractWithPayments,
    SponsorDetail,
    MatchDetail
)
from app.schemas.payment import (
    PaymentBase,
    PaymentCreate,
    PaymentUpdate,
    PaymentResponse,
    ContractDetail
)

# Export all schemas
__all__ = [
    # Sponsor schemas
    "SponsorBase",
    "SponsorCreate",
    "SponsorUpdate",
    "SponsorResponse",
    "SponsorWithContracts",
    
    # Match schemas
    "MatchBase",
    "MatchCreate",
    "MatchUpdate",
    "MatchResponse",
    "MatchWithContracts",
    
    # Contract schemas
    "ContractBase",
    "ContractCreate",
    "ContractUpdate",
    "ContractResponse",
    "ContractWithPayments",
    "SponsorDetail",
    "MatchDetail",
    
    # Payment schemas
    "PaymentBase",
    "PaymentCreate",
    "PaymentUpdate",
    "PaymentResponse",
    "ContractDetail",
]
