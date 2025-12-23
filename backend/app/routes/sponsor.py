from fastapi import APIRouter, Depends, Query, status
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app.schemas.sponsor import SponsorCreate, SponsorUpdate, SponsorResponse
from app.schemas.contract import ContractResponse
from app.services import sponsor_service
from app.models.sponsor import SponsorStatus

# Create router
router = APIRouter(
    prefix="/sponsors",
    tags=["sponsors"]
)


@router.get("/", response_model=List[SponsorResponse], status_code=status.HTTP_200_OK)
def list_sponsors(
    skip: int = Query(0, ge=0, description="Number of records to skip"),
    limit: int = Query(100, ge=1, le=1000, description="Maximum number of records to return"),
    db: Session = Depends(get_db)
):
    """
    Get all sponsors with pagination.
    
    - **skip**: Number of records to skip (default: 0)
    - **limit**: Maximum number of records to return (default: 100, max: 1000)
    """
    sponsors = sponsor_service.get_all_sponsors(db, skip=skip, limit=limit)
    return sponsors


@router.get("/search", response_model=List[SponsorResponse], status_code=status.HTTP_200_OK)
def search_sponsors(
    name: Optional[str] = Query(None, description="Filter by sponsor name (partial match)"),
    industry: Optional[str] = Query(None, description="Filter by industry (partial match)"),
    status: Optional[SponsorStatus] = Query(None, description="Filter by status"),
    db: Session = Depends(get_db)
):
    """
    Search sponsors by criteria.
    
    - **name**: Filter by name (partial match, case-insensitive)
    - **industry**: Filter by industry (partial match, case-insensitive)
    - **status**: Filter by status (Active, Inactive, Pending)
    """
    sponsors = sponsor_service.search_sponsors(db, name=name, industry=industry, status=status)
    return sponsors


@router.get("/industry/{industry}", response_model=List[SponsorResponse], status_code=status.HTTP_200_OK)
def get_sponsors_by_industry(
    industry: str,
    db: Session = Depends(get_db)
):
    """
    Get all sponsors in a specific industry.
    
    - **industry**: Industry to filter by (partial match, case-insensitive)
    """
    sponsors = sponsor_service.get_sponsors_by_industry(db, industry)
    return sponsors


@router.get("/{sponsor_id}", response_model=SponsorResponse, status_code=status.HTTP_200_OK)
def get_sponsor(
    sponsor_id: int,
    db: Session = Depends(get_db)
):
    """
    Get a sponsor by ID.
    
    - **sponsor_id**: ID of the sponsor to retrieve
    """
    sponsor = sponsor_service.get_sponsor_by_id(db, sponsor_id)
    return sponsor


@router.get("/{sponsor_id}/contracts", response_model=List[ContractResponse], status_code=status.HTTP_200_OK)
def get_sponsor_contracts(
    sponsor_id: int,
    db: Session = Depends(get_db)
):
    """
    Get all contracts for a specific sponsor.
    
    - **sponsor_id**: ID of the sponsor
    """
    contracts = sponsor_service.get_sponsor_contracts(db, sponsor_id)
    return contracts


@router.post("/", response_model=SponsorResponse, status_code=status.HTTP_201_CREATED)
def create_sponsor(
    sponsor_data: SponsorCreate,
    db: Session = Depends(get_db)
):
    """
    Create a new sponsor.
    
    Validates:
    - Email format and uniqueness
    - Phone number (must contain at least 10 digits)
    - Required fields are not empty
    """
    sponsor = sponsor_service.create_sponsor(db, sponsor_data)
    return sponsor


@router.put("/{sponsor_id}", response_model=SponsorResponse, status_code=status.HTTP_200_OK)
def update_sponsor(
    sponsor_id: int,
    sponsor_data: SponsorUpdate,
    db: Session = Depends(get_db)
):
    """
    Update an existing sponsor.
    
    - **sponsor_id**: ID of the sponsor to update
    - All fields are optional, only provided fields will be updated
    - Email uniqueness is validated if email is being updated
    """
    sponsor = sponsor_service.update_sponsor(db, sponsor_id, sponsor_data)
    return sponsor


@router.delete("/{sponsor_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_sponsor(
    sponsor_id: int,
    db: Session = Depends(get_db)
):
    """
    Delete a sponsor.
    
    - **sponsor_id**: ID of the sponsor to delete
    - Returns 204 No Content on success
    - Cascades to delete all associated contracts
    """
    sponsor_service.delete_sponsor(db, sponsor_id)
    return None
