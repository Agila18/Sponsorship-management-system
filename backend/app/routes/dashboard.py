from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.services import dashboard_service
from app.schemas.sponsor import SponsorResponse
from app.schemas.match import MatchResponse

# Create router
router = APIRouter(
    prefix="/dashboard",
    tags=["dashboard"]
)


@router.get("/", status_code=status.HTTP_200_OK)
def get_dashboard_analytics(db: Session = Depends(get_db)):
    """
    Get comprehensive dashboard analytics.
    
    Returns:
    - **total_sponsors**: Count of active sponsors
    - **total_matches**: Count of all matches
    - **upcoming_matches**: Count of upcoming scheduled matches
    - **active_contracts**: Count of contracts (excluding cancelled)
    - **total_revenue**: Sum of all payments received
    - **pending_revenue**: Sum of remaining amounts from pending/partial contracts
    - **recent_sponsors**: 5 most recently created sponsors
    - **recent_matches**: 5 upcoming matches
    - **payment_status_breakdown**: Count by payment status
    """
    analytics = dashboard_service.get_dashboard_analytics(db)
    return analytics


@router.get("/revenue", status_code=status.HTTP_200_OK)
def get_revenue_summary(db: Session = Depends(get_db)):
    """
    Get detailed revenue summary.
    
    Returns:
    - **total_contract_value**: Total value of all active contracts
    - **total_revenue_received**: Total payments received
    - **pending_revenue**: Outstanding amount to be collected
    - **collection_rate**: Percentage of revenue collected
    """
    summary = dashboard_service.get_revenue_summary(db)
    return summary
