from sqlalchemy.orm import Session
from sqlalchemy.exc import SQLAlchemyError
from typing import List, Optional
from datetime import date
from app.models.match import Match, MatchStatus
from app.models.contract import Contract
from app.schemas.match import MatchCreate, MatchUpdate
from app.exceptions import NotFoundException, DatabaseException, ValidationException


def get_all_matches(db: Session, skip: int = 0, limit: int = 100) -> List[Match]:
    """
    Get all matches with pagination.
    
    Args:
        db: Database session
        skip: Number of records to skip
        limit: Maximum number of records to return
        
    Returns:
        List of Match objects
    """
    try:
        return db.query(Match).offset(skip).limit(limit).all()
    except SQLAlchemyError as e:
        raise DatabaseException(f"Failed to retrieve matches: {str(e)}")


def get_match_by_id(db: Session, match_id: int) -> Match:
    """
    Get a match by ID.
    
    Args:
        db: Database session
        match_id: ID of the match
        
    Returns:
        Match object
        
    Raises:
        NotFoundException: If match not found
    """
    try:
        match = db.query(Match).filter(Match.match_id == match_id).first()
        if not match:
            raise NotFoundException(f"Match with ID {match_id} not found")
        return match
    except NotFoundException:
        raise
    except SQLAlchemyError as e:
        raise DatabaseException(f"Failed to retrieve match: {str(e)}")


def create_match(db: Session, match_data: MatchCreate) -> Match:
    """
    Create a new match.
    
    Args:
        db: Database session
        match_data: Match creation data
        
    Returns:
        Created Match object
        
    Raises:
        ValidationException: If match date is in the past
        DatabaseException: If database operation fails
    """
    try:
        # Validate match_date is in the future
        if match_data.match_date < date.today():
            raise ValidationException("Match date cannot be in the past")
        
        # Create new match
        db_match = Match(**match_data.dict())
        db.add(db_match)
        db.commit()
        db.refresh(db_match)
        return db_match
        
    except ValidationException:
        raise
    except SQLAlchemyError as e:
        db.rollback()
        raise DatabaseException(f"Failed to create match: {str(e)}")


def update_match(db: Session, match_id: int, match_data: MatchUpdate) -> Match:
    """
    Update an existing match.
    
    Args:
        db: Database session
        match_id: ID of the match to update
        match_data: Updated match data
        
    Returns:
        Updated Match object
        
    Raises:
        NotFoundException: If match not found
        ValidationException: If match date is in the past
        DatabaseException: If database operation fails
    """
    try:
        # Get existing match
        match = get_match_by_id(db, match_id)
        
        # Validate match_date if being updated
        if match_data.match_date and match_data.match_date < date.today():
            raise ValidationException("Match date cannot be in the past")
        
        # Update fields
        update_data = match_data.dict(exclude_unset=True)
        for field, value in update_data.items():
            setattr(match, field, value)
        
        db.commit()
        db.refresh(match)
        return match
        
    except (NotFoundException, ValidationException):
        raise
    except SQLAlchemyError as e:
        db.rollback()
        raise DatabaseException(f"Failed to update match: {str(e)}")


def delete_match(db: Session, match_id: int) -> None:
    """
    Delete a match.
    
    Args:
        db: Database session
        match_id: ID of the match to delete
        
    Raises:
        NotFoundException: If match not found
        DatabaseException: If database operation fails
    """
    try:
        match = get_match_by_id(db, match_id)
        db.delete(match)
        db.commit()
        
    except NotFoundException:
        raise
    except SQLAlchemyError as e:
        db.rollback()
        raise DatabaseException(f"Failed to delete match: {str(e)}")


def get_upcoming_matches(db: Session) -> List[Match]:
    """
    Get all upcoming matches (Scheduled status and future date).
    
    Args:
        db: Database session
        
    Returns:
        List of upcoming Match objects
    """
    try:
        today = date.today()
        return db.query(Match).filter(
            Match.match_status == MatchStatus.Scheduled,
            Match.match_date >= today
        ).order_by(Match.match_date).all()
        
    except SQLAlchemyError as e:
        raise DatabaseException(f"Failed to retrieve upcoming matches: {str(e)}")


def get_matches_by_sport(db: Session, sport_type: str) -> List[Match]:
    """
    Get all matches for a specific sport type.
    
    Args:
        db: Database session
        sport_type: Sport type to filter by
        
    Returns:
        List of Match objects
    """
    try:
        return db.query(Match).filter(
            Match.sport_type.ilike(f"%{sport_type}%")
        ).all()
    except SQLAlchemyError as e:
        raise DatabaseException(f"Failed to retrieve matches by sport: {str(e)}")


def search_matches(
    db: Session,
    start_date: Optional[date] = None,
    end_date: Optional[date] = None,
    venue: Optional[str] = None,
    status: Optional[MatchStatus] = None
) -> List[Match]:
    """
    Search matches by criteria with date range filter.
    
    Args:
        db: Database session
        start_date: Filter matches from this date
        end_date: Filter matches until this date
        venue: Filter by venue (partial match)
        status: Filter by match status
        
    Returns:
        List of matching Match objects
    """
    try:
        query = db.query(Match)
        
        if start_date:
            query = query.filter(Match.match_date >= start_date)
        
        if end_date:
            query = query.filter(Match.match_date <= end_date)
        
        if venue:
            query = query.filter(Match.venue.ilike(f"%{venue}%"))
        
        if status:
            query = query.filter(Match.match_status == status)
        
        return query.order_by(Match.match_date).all()
        
    except SQLAlchemyError as e:
        raise DatabaseException(f"Failed to search matches: {str(e)}")


def get_match_contracts(db: Session, match_id: int) -> List[Contract]:
    """
    Get all contracts for a specific match.
    
    Args:
        db: Database session
        match_id: ID of the match
        
    Returns:
        List of Contract objects
        
    Raises:
        NotFoundException: If match not found
    """
    try:
        # Verify match exists
        match = get_match_by_id(db, match_id)
        
        # Return contracts
        return db.query(Contract).filter(Contract.match_id == match_id).all()
        
    except NotFoundException:
        raise
    except SQLAlchemyError as e:
        raise DatabaseException(f"Failed to retrieve match contracts: {str(e)}")
