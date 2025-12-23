"""
Models package for Sponsorship Management System.
This module imports all models and creates database tables.
"""

from app.database import Base, engine
from app.models.sponsor import Sponsor, SponsorStatus
from app.models.match import Match, MatchStatus
from app.models.contract import Contract, PaymentStatus
from app.models.payment import Payment, PaymentMethod

# Create all tables in the database
Base.metadata.create_all(bind=engine)

# Export all models and enums
__all__ = [
    "Sponsor",
    "Match",
    "Contract",
    "Payment",
    "SponsorStatus",
    "MatchStatus",
    "PaymentStatus",
    "PaymentMethod",
]
