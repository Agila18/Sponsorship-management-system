from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError, SQLAlchemyError
from typing import List, Optional
from app.models.sponsor import Sponsor, SponsorStatus
from app.models.contract import Contract
from app.schemas.sponsor import SponsorCreate, SponsorUpdate
from app.exceptions import NotFoundException, DuplicateException, DatabaseException


def get_all_sponsors(db: Session, skip: int = 0, limit: int = 100) -> List[Sponsor]:
    """
    Get all sponsors with pagination.
    
    Args:
        db: Database session
        skip: Number of records to skip
        limit: Maximum number of records to return
        
    Returns:
        List of Sponsor objects
    """
    try:
        return db.query(Sponsor).offset(skip).limit(limit).all()
    except SQLAlchemyError as e:
        raise DatabaseException(f"Failed to retrieve sponsors: {str(e)}")


def get_sponsor_by_id(db: Session, sponsor_id: int) -> Sponsor:
    """
    Get a sponsor by ID.
    
    Args:
        db: Database session
        sponsor_id: ID of the sponsor
        
    Returns:
        Sponsor object
        
    Raises:
        NotFoundException: If sponsor not found
    """
    try:
        sponsor = db.query(Sponsor).filter(Sponsor.sponsor_id == sponsor_id).first()
        if not sponsor:
            raise NotFoundException(f"Sponsor with ID {sponsor_id} not found")
        return sponsor
    except NotFoundException:
        raise
    except SQLAlchemyError as e:
        raise DatabaseException(f"Failed to retrieve sponsor: {str(e)}")


def create_sponsor(db: Session, sponsor_data: SponsorCreate) -> Sponsor:
    """
    Create a new sponsor.
    
    Args:
        db: Database session
        sponsor_data: Sponsor creation data
        
    Returns:
        Created Sponsor object
        
    Raises:
        DuplicateException: If email already exists
        DatabaseException: If database operation fails
    """
    try:
        # Check for duplicate email
        existing_sponsor = db.query(Sponsor).filter(Sponsor.email == sponsor_data.email).first()
        if existing_sponsor:
            raise DuplicateException(f"Sponsor with email '{sponsor_data.email}' already exists")
        
        # Create new sponsor
        db_sponsor = Sponsor(**sponsor_data.dict())
        db.add(db_sponsor)
        db.commit()
        db.refresh(db_sponsor)
        return db_sponsor
        
    except DuplicateException:
        raise
    except IntegrityError as e:
        db.rollback()
        raise DuplicateException(f"Sponsor with this email already exists")
    except SQLAlchemyError as e:
        db.rollback()
        raise DatabaseException(f"Failed to create sponsor: {str(e)}")


def update_sponsor(db: Session, sponsor_id: int, sponsor_data: SponsorUpdate) -> Sponsor:
    """
    Update an existing sponsor.
    
    Args:
        db: Database session
        sponsor_id: ID of the sponsor to update
        sponsor_data: Updated sponsor data
        
    Returns:
        Updated Sponsor object
        
    Raises:
        NotFoundException: If sponsor not found
        DuplicateException: If updated email already exists
        DatabaseException: If database operation fails
    """
    try:
        # Get existing sponsor
        sponsor = get_sponsor_by_id(db, sponsor_id)
        
        # Check for email uniqueness if email is being updated
        if sponsor_data.email and sponsor_data.email != sponsor.email:
            existing_sponsor = db.query(Sponsor).filter(Sponsor.email == sponsor_data.email).first()
            if existing_sponsor:
                raise DuplicateException(f"Sponsor with email '{sponsor_data.email}' already exists")
        
        # Update fields
        update_data = sponsor_data.dict(exclude_unset=True)
        for field, value in update_data.items():
            setattr(sponsor, field, value)
        
        db.commit()
        db.refresh(sponsor)
        return sponsor
        
    except (NotFoundException, DuplicateException):
        raise
    except IntegrityError as e:
        db.rollback()
        raise DuplicateException(f"Email already exists")
    except SQLAlchemyError as e:
        db.rollback()
        raise DatabaseException(f"Failed to update sponsor: {str(e)}")


def delete_sponsor(db: Session, sponsor_id: int) -> None:
    """
    Delete a sponsor.
    
    Args:
        db: Database session
        sponsor_id: ID of the sponsor to delete
        
    Raises:
        NotFoundException: If sponsor not found
        DatabaseException: If database operation fails
    """
    try:
        sponsor = get_sponsor_by_id(db, sponsor_id)
        db.delete(sponsor)
        db.commit()
        
    except NotFoundException:
        raise
    except SQLAlchemyError as e:
        db.rollback()
        raise DatabaseException(f"Failed to delete sponsor: {str(e)}")


def search_sponsors(
    db: Session, 
    name: Optional[str] = None, 
    industry: Optional[str] = None, 
    status: Optional[SponsorStatus] = None
) -> List[Sponsor]:
    """
    Search sponsors by criteria.
    
    Args:
        db: Database session
        name: Filter by name (partial match)
        industry: Filter by industry (partial match)
        status: Filter by status
        
    Returns:
        List of matching Sponsor objects
    """
    try:
        query = db.query(Sponsor)
        
        if name:
            query = query.filter(Sponsor.name.ilike(f"%{name}%"))
        
        if industry:
            query = query.filter(Sponsor.industry.ilike(f"%{industry}%"))
        
        if status:
            query = query.filter(Sponsor.status == status)
        
        return query.all()
        
    except SQLAlchemyError as e:
        raise DatabaseException(f"Failed to search sponsors: {str(e)}")


def get_sponsors_by_industry(db: Session, industry: str) -> List[Sponsor]:
    """
    Get all sponsors in a specific industry.
    
    Args:
        db: Database session
        industry: Industry to filter by
        
    Returns:
        List of Sponsor objects
    """
    try:
        return db.query(Sponsor).filter(Sponsor.industry.ilike(f"%{industry}%")).all()
    except SQLAlchemyError as e:
        raise DatabaseException(f"Failed to retrieve sponsors by industry: {str(e)}")


def get_sponsor_contracts(db: Session, sponsor_id: int) -> List[Contract]:
    """
    Get all contracts for a specific sponsor.
    
    Args:
        db: Database session
        sponsor_id: ID of the sponsor
        
    Returns:
        List of Contract objects
        
    Raises:
        NotFoundException: If sponsor not found
    """
    try:
        # Verify sponsor exists
        sponsor = get_sponsor_by_id(db, sponsor_id)
        
        # Return contracts
        return db.query(Contract).filter(Contract.sponsor_id == sponsor_id).all()
        
    except NotFoundException:
        raise
    except SQLAlchemyError as e:
        raise DatabaseException(f"Failed to retrieve sponsor contracts: {str(e)}")
