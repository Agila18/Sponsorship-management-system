from fastapi import APIRouter, Depends, Query, status
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import date
from app.database import get_db
from app.schemas.match import MatchCreate, MatchUpdate, MatchResponse
from app.schemas.contract import ContractResponse
from app.services import match_service
from app.models.match import MatchStatus

# Create router
router = APIRouter(
    prefix="/matches",
    tags=["matches"]
)


@router.get("/", response_model=List[MatchResponse], status_code=status.HTTP_200_OK)
def list_matches(
    skip: int = Query(0, ge=0, description="Number of records to skip"),
    limit: int = Query(100, ge=1, le=1000, description="Maximum number of records to return"),
    db: Session = Depends(get_db)
):
    """
    Get all matches with pagination.
    
    - **skip**: Number of records to skip (default: 0)
    - **limit**: Maximum number of records to return (default: 100, max: 1000)
    """
    matches = match_service.get_all_matches(db, skip=skip, limit=limit)
    return matches


@router.get("/upcoming", response_model=List[MatchResponse], status_code=status.HTTP_200_OK)
def get_upcoming_matches(
    db: Session = Depends(get_db)
):
    """
    Get all upcoming matches (Scheduled status and future dates).
    
    Returns matches ordered by date.
    """
    matches = match_service.get_upcoming_matches(db)
    return matches


@router.get("/search", response_model=List[MatchResponse], status_code=status.HTTP_200_OK)
def search_matches(
    start_date: Optional[date] = Query(None, description="Filter matches from this date"),
    end_date: Optional[date] = Query(None, description="Filter matches until this date"),
    venue: Optional[str] = Query(None, description="Filter by venue (partial match)"),
    status: Optional[MatchStatus] = Query(None, description="Filter by match status"),
    db: Session = Depends(get_db)
):
    """
    Search matches by criteria with date range filter.
    
    - **start_date**: Filter matches from this date (YYYY-MM-DD)
    - **end_date**: Filter matches until this date (YYYY-MM-DD)
    - **venue**: Filter by venue (partial match, case-insensitive)
    - **status**: Filter by match status (Scheduled, Ongoing, Completed, Cancelled)
    """
    matches = match_service.search_matches(
        db, 
        start_date=start_date, 
        end_date=end_date, 
        venue=venue, 
        status=status
    )
    return matches


@router.get("/sport/{sport_type}", response_model=List[MatchResponse], status_code=status.HTTP_200_OK)
def get_matches_by_sport(
    sport_type: str,
    db: Session = Depends(get_db)
):
    """
    Get all matches for a specific sport type.
    
    - **sport_type**: Sport type to filter by (partial match, case-insensitive)
    """
    matches = match_service.get_matches_by_sport(db, sport_type)
    return matches


@router.get("/{match_id}", response_model=MatchResponse, status_code=status.HTTP_200_OK)
def get_match(
    match_id: int,
    db: Session = Depends(get_db)
):
    """
    Get a match by ID.
    
    - **match_id**: ID of the match to retrieve
    """
    match = match_service.get_match_by_id(db, match_id)
    return match


@router.get("/{match_id}/contracts", response_model=List[ContractResponse], status_code=status.HTTP_200_OK)
def get_match_contracts(
    match_id: int,
    db: Session = Depends(get_db)
):
    """
    Get all contracts for a specific match.
    
    - **match_id**: ID of the match
    """
    contracts = match_service.get_match_contracts(db, match_id)
    return contracts


@router.post("/", response_model=MatchResponse, status_code=status.HTTP_201_CREATED)
def create_match(
    match_data: MatchCreate,
    db: Session = Depends(get_db)
):
    """
    Create a new match.
    
    Validates:
    - Match date is not in the past
    - Required fields are not empty
    - Estimated audience is non-negative (if provided)
    """
    match = match_service.create_match(db, match_data)
    return match


@router.put("/{match_id}", response_model=MatchResponse, status_code=status.HTTP_200_OK)
def update_match(
    match_id: int,
    match_data: MatchUpdate,
    db: Session = Depends(get_db)
):
    """
    Update an existing match.
    
    - **match_id**: ID of the match to update
    - All fields are optional, only provided fields will be updated
    - Date validation is applied if match_date is being updated
    """
    match = match_service.update_match(db, match_id, match_data)
    return match


@router.delete("/{match_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_match(
    match_id: int,
    db: Session = Depends(get_db)
):
    """
    Delete a match.
    
    - **match_id**: ID of the match to delete
    - Returns 204 No Content on success
    - Cascades to delete all associated contracts
    """
    match_service.delete_match(db, match_id)
    return None
