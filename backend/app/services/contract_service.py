from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError, SQLAlchemyError
from typing import List
from decimal import Decimal
from app.models.contract import Contract, PaymentStatus
from app.models.sponsor import Sponsor
from app.models.match import Match
from app.models.payment import Payment
from app.schemas.contract import ContractCreate, ContractUpdate
from app.exceptions import NotFoundException, DatabaseException, ValidationException


def get_all_contracts(db: Session, skip: int = 0, limit: int = 100) -> List[Contract]:
    """
    Get all contracts with pagination, including sponsor and match details.
    
    Args:
        db: Database session
        skip: Number of records to skip
        limit: Maximum number of records to return
        
    Returns:
        List of Contract objects with relationships loaded
    """
    try:
        return db.query(Contract).offset(skip).limit(limit).all()
    except SQLAlchemyError as e:
        raise DatabaseException(f"Failed to retrieve contracts: {str(e)}")


def get_contract_by_id(db: Session, contract_id: int) -> Contract:
    """
    Get a contract by ID with sponsor and match details.
    
    Args:
        db: Database session
        contract_id: ID of the contract
        
    Returns:
        Contract object with relationships loaded
        
    Raises:
        NotFoundException: If contract not found
    """
    try:
        contract = db.query(Contract).filter(Contract.contract_id == contract_id).first()
        if not contract:
            raise NotFoundException(f"Contract with ID {contract_id} not found")
        return contract
    except NotFoundException:
        raise
    except SQLAlchemyError as e:
        raise DatabaseException(f"Failed to retrieve contract: {str(e)}")


def create_contract(db: Session, contract_data: ContractCreate) -> Contract:
    """
    Create a new contract.
    
    Args:
        db: Database session
        contract_data: Contract creation data
        
    Returns:
        Created Contract object
        
    Raises:
        NotFoundException: If sponsor or match not found
        ValidationException: If validation fails
        DatabaseException: If database operation fails
    """
    try:
        # Validate sponsor exists
        sponsor = db.query(Sponsor).filter(Sponsor.sponsor_id == contract_data.sponsor_id).first()
        if not sponsor:
            raise NotFoundException(f"Sponsor with ID {contract_data.sponsor_id} not found")
        
        # Validate match exists
        match = db.query(Match).filter(Match.match_id == contract_data.match_id).first()
        if not match:
            raise NotFoundException(f"Match with ID {contract_data.match_id} not found")
        
        # Create new contract with initial payment_status as Pending
        contract_dict = contract_data.dict()
        db_contract = Contract(**contract_dict, payment_status=PaymentStatus.Pending)
        
        db.add(db_contract)
        db.commit()
        db.refresh(db_contract)
        return db_contract
        
    except (NotFoundException, ValidationException):
        raise
    except IntegrityError as e:
        db.rollback()
        raise ValidationException(f"Invalid foreign key reference: {str(e)}")
    except SQLAlchemyError as e:
        db.rollback()
        raise DatabaseException(f"Failed to create contract: {str(e)}")


def update_contract(db: Session, contract_id: int, contract_data: ContractUpdate) -> Contract:
    """
    Update an existing contract, including payment_status.
    
    Args:
        db: Database session
        contract_id: ID of the contract to update
        contract_data: Updated contract data
        
    Returns:
        Updated Contract object
        
    Raises:
        NotFoundException: If contract, sponsor, or match not found
        DatabaseException: If database operation fails
    """
    try:
        # Get existing contract
        contract = get_contract_by_id(db, contract_id)
        
        # Validate sponsor if being updated
        if contract_data.sponsor_id:
            sponsor = db.query(Sponsor).filter(Sponsor.sponsor_id == contract_data.sponsor_id).first()
            if not sponsor:
                raise NotFoundException(f"Sponsor with ID {contract_data.sponsor_id} not found")
        
        # Validate match if being updated
        if contract_data.match_id:
            match = db.query(Match).filter(Match.match_id == contract_data.match_id).first()
            if not match:
                raise NotFoundException(f"Match with ID {contract_data.match_id} not found")
        
        # Update fields
        update_data = contract_data.dict(exclude_unset=True)
        for field, value in update_data.items():
            setattr(contract, field, value)
        
        db.commit()
        db.refresh(contract)
        return contract
        
    except NotFoundException:
        raise
    except IntegrityError as e:
        db.rollback()
        raise ValidationException(f"Invalid foreign key reference: {str(e)}")
    except SQLAlchemyError as e:
        db.rollback()
        raise DatabaseException(f"Failed to update contract: {str(e)}")


def delete_contract(db: Session, contract_id: int) -> None:
    """
    Delete a contract.
    
    Args:
        db: Database session
        contract_id: ID of the contract to delete
        
    Raises:
        NotFoundException: If contract not found
        DatabaseException: If database operation fails
    """
    try:
        contract = get_contract_by_id(db, contract_id)
        db.delete(contract)
        db.commit()
        
    except NotFoundException:
        raise
    except SQLAlchemyError as e:
        db.rollback()
        raise DatabaseException(f"Failed to delete contract: {str(e)}")


def get_contracts_by_sponsor(db: Session, sponsor_id: int) -> List[Contract]:
    """
    Get all contracts for a specific sponsor.
    
    Args:
        db: Database session
        sponsor_id: ID of the sponsor
        
    Returns:
        List of Contract objects
    """
    try:
        # Validate sponsor exists
        sponsor = db.query(Sponsor).filter(Sponsor.sponsor_id == sponsor_id).first()
        if not sponsor:
            raise NotFoundException(f"Sponsor with ID {sponsor_id} not found")
        
        return db.query(Contract).filter(Contract.sponsor_id == sponsor_id).all()
    except NotFoundException:
        raise
    except SQLAlchemyError as e:
        raise DatabaseException(f"Failed to retrieve contracts by sponsor: {str(e)}")


def get_contracts_by_match(db: Session, match_id: int) -> List[Contract]:
    """
    Get all contracts for a specific match.
    
    Args:
        db: Database session
        match_id: ID of the match
        
    Returns:
        List of Contract objects
    """
    try:
        # Validate match exists
        match = db.query(Match).filter(Match.match_id == match_id).first()
        if not match:
            raise NotFoundException(f"Match with ID {match_id} not found")
        
        return db.query(Contract).filter(Contract.match_id == match_id).all()
    except NotFoundException:
        raise
    except SQLAlchemyError as e:
        raise DatabaseException(f"Failed to retrieve contracts by match: {str(e)}")


def get_contracts_by_status(db: Session, payment_status: PaymentStatus) -> List[Contract]:
    """
    Get all contracts with a specific payment status.
    
    Args:
        db: Database session
        payment_status: Payment status to filter by
        
    Returns:
        List of Contract objects
    """
    try:
        return db.query(Contract).filter(Contract.payment_status == payment_status).all()
    except SQLAlchemyError as e:
        raise DatabaseException(f"Failed to retrieve contracts by status: {str(e)}")


def calculate_contract_paid_amount(db: Session, contract_id: int) -> Decimal:
    """
    Calculate the total paid amount for a contract (sum of all payments).
    
    Args:
        db: Database session
        contract_id: ID of the contract
        
    Returns:
        Total paid amount as Decimal
        
    Raises:
        NotFoundException: If contract not found
    """
    try:
        # Verify contract exists
        contract = get_contract_by_id(db, contract_id)
        
        # Sum all payments for this contract
        total_paid = db.query(Payment).filter(
            Payment.contract_id == contract_id
        ).with_entities(
            db.func.sum(Payment.amount)
        ).scalar()
        
        return Decimal(total_paid) if total_paid else Decimal(0)
        
    except NotFoundException:
        raise
    except SQLAlchemyError as e:
        raise DatabaseException(f"Failed to calculate paid amount: {str(e)}")


def update_contract_payment_status(db: Session, contract_id: int) -> Contract:
    """
    Auto-update contract payment status based on payments.
    
    Logic:
    - Paid: Total payments >= contract amount
    - Partial: Total payments > 0 but < contract amount
    - Pending: No payments
    
    Args:
        db: Database session
        contract_id: ID of the contract
        
    Returns:
        Updated Contract object
        
    Raises:
        NotFoundException: If contract not found
    """
    try:
        # Get contract
        contract = get_contract_by_id(db, contract_id)
        
        # Calculate paid amount
        total_paid = calculate_contract_paid_amount(db, contract_id)
        contract_amount = Decimal(str(contract.amount))
        
        # Determine new status
        if total_paid >= contract_amount:
            new_status = PaymentStatus.Paid
        elif total_paid > 0:
            new_status = PaymentStatus.Partial
        else:
            new_status = PaymentStatus.Pending
        
        # Update status if changed
        if contract.payment_status != new_status:
            contract.payment_status = new_status
            db.commit()
            db.refresh(contract)
        
        return contract
        
    except NotFoundException:
        raise
    except SQLAlchemyError as e:
        db.rollback()
        raise DatabaseException(f"Failed to update payment status: {str(e)}")
