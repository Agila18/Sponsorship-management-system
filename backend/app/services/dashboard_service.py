from sqlalchemy.orm import Session
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy import func
from datetime import date
from decimal import Decimal
from typing import Dict, List, Any
from app.models.sponsor import Sponsor, SponsorStatus
from app.models.match import Match, MatchStatus
from app.models.contract import Contract, PaymentStatus
from app.models.payment import Payment
from app.exceptions import DatabaseException


def get_dashboard_analytics(db: Session) -> Dict[str, Any]:
    """
    Get comprehensive dashboard analytics.
    
    Args:
        db: Database session
        
    Returns:
        Dictionary with dashboard metrics
    """
    try:
        # Total active sponsors
        total_sponsors = db.query(Sponsor).filter(
            Sponsor.status == SponsorStatus.Active
        ).count()
        
        # Total matches
        total_matches = db.query(Match).count()
        
        # Upcoming matches (Scheduled and future date)
        today = date.today()
        upcoming_matches = db.query(Match).filter(
            Match.match_status == MatchStatus.Scheduled,
            Match.match_date >= today
        ).count()
        
        # Active contracts (not cancelled)
        active_contracts = db.query(Contract).filter(
            Contract.payment_status != PaymentStatus.Cancelled
        ).count()
        
        # Total revenue (sum of all payments)
        total_revenue_query = db.query(func.sum(Payment.amount)).scalar()
        total_revenue = float(total_revenue_query) if total_revenue_query else 0.0
        
        # Calculate pending revenue
        pending_revenue = _calculate_pending_revenue(db)
        
        # Recent sponsors (5 most recent)
        recent_sponsors = db.query(Sponsor).order_by(
            Sponsor.created_date.desc()
        ).limit(5).all()
        
        # Recent upcoming matches (5 upcoming)
        recent_matches = db.query(Match).filter(
            Match.match_status == MatchStatus.Scheduled,
            Match.match_date >= today
        ).order_by(Match.match_date).limit(5).all()
        
        # Payment status breakdown
        payment_status_breakdown = {
            "pending": db.query(Contract).filter(
                Contract.payment_status == PaymentStatus.Pending
            ).count(),
            "paid": db.query(Contract).filter(
                Contract.payment_status == PaymentStatus.Paid
            ).count(),
            "partial": db.query(Contract).filter(
                Contract.payment_status == PaymentStatus.Partial
            ).count(),
            "cancelled": db.query(Contract).filter(
                Contract.payment_status == PaymentStatus.Cancelled
            ).count()
        }
        
        return {
            "total_sponsors": total_sponsors,
            "total_matches": total_matches,
            "upcoming_matches": upcoming_matches,
            "active_contracts": active_contracts,
            "total_revenue": total_revenue,
            "pending_revenue": pending_revenue,
            "recent_sponsors": recent_sponsors,
            "recent_matches": recent_matches,
            "payment_status_breakdown": payment_status_breakdown
        }
        
    except SQLAlchemyError as e:
        raise DatabaseException(f"Failed to retrieve dashboard analytics: {str(e)}")


def _calculate_pending_revenue(db: Session) -> float:
    """
    Calculate total pending revenue from pending and partial contracts.
    
    Args:
        db: Database session
        
    Returns:
        Total pending revenue as float
    """
    try:
        # Get all pending and partial contracts
        contracts = db.query(Contract).filter(
            Contract.payment_status.in_([PaymentStatus.Pending, PaymentStatus.Partial])
        ).all()
        
        total_pending = Decimal(0)
        
        for contract in contracts:
            # Get total paid for this contract
            total_paid = db.query(func.sum(Payment.amount)).filter(
                Payment.contract_id == contract.contract_id
            ).scalar()
            
            total_paid = Decimal(total_paid) if total_paid else Decimal(0)
            contract_amount = Decimal(str(contract.amount))
            
            # Add remaining amount to total pending
            remaining = contract_amount - total_paid
            total_pending += max(remaining, Decimal(0))
        
        return float(total_pending)
        
    except SQLAlchemyError as e:
        raise DatabaseException(f"Failed to calculate pending revenue: {str(e)}")


def get_revenue_summary(db: Session) -> Dict[str, float]:
    """
    Get revenue summary with total, paid, and pending amounts.
    
    Args:
        db: Database session
        
    Returns:
        Dictionary with revenue metrics
    """
    try:
        # Total contract value
        total_contract_value = db.query(func.sum(Contract.amount)).filter(
            Contract.payment_status != PaymentStatus.Cancelled
        ).scalar()
        total_contract_value = float(total_contract_value) if total_contract_value else 0.0
        
        # Total revenue received
        total_revenue = db.query(func.sum(Payment.amount)).scalar()
        total_revenue = float(total_revenue) if total_revenue else 0.0
        
        # Pending revenue
        pending_revenue = _calculate_pending_revenue(db)
        
        return {
            "total_contract_value": total_contract_value,
            "total_revenue_received": total_revenue,
            "pending_revenue": pending_revenue,
            "collection_rate": (total_revenue / total_contract_value * 100) if total_contract_value > 0 else 0.0
        }
        
    except SQLAlchemyError as e:
        raise DatabaseException(f"Failed to retrieve revenue summary: {str(e)}")
