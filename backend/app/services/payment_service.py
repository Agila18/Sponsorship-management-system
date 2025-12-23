from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError, SQLAlchemyError
from sqlalchemy import extract
from typing import List, Dict
from decimal import Decimal
from datetime import date
from app.models.payment import Payment
from app.models.contract import Contract
from app.schemas.payment import PaymentCreate
from app.exceptions import NotFoundException, DatabaseException, ValidationException, DuplicateException
from app.utils import generate_transaction_reference


def get_all_payments(db: Session, skip: int = 0, limit: int = 100) -> List[Payment]:
    """
    Get all payments with pagination.
    
    Args:
        db: Database session
        skip: Number of records to skip
        limit: Maximum number of records to return
        
    Returns:
        List of Payment objects
    """
    try:
        return db.query(Payment).offset(skip).limit(limit).all()
    except SQLAlchemyError as e:
        raise DatabaseException(f"Failed to retrieve payments: {str(e)}")


def get_payment_by_id(db: Session, payment_id: int) -> Payment:
    """
    Get a payment by ID.
    
    Args:
        db: Database session
        payment_id: ID of the payment
        
    Returns:
        Payment object
        
    Raises:
        NotFoundException: If payment not found
    """
    try:
        payment = db.query(Payment).filter(Payment.payment_id == payment_id).first()
        if not payment:
            raise NotFoundException(f"Payment with ID {payment_id} not found")
        return payment
    except NotFoundException:
        raise
    except SQLAlchemyError as e:
        raise DatabaseException(f"Failed to retrieve payment: {str(e)}")


def calculate_remaining_amount(db: Session, contract_id: int) -> Decimal:
    """
    Calculate the remaining amount for a contract.
    
    Args:
        db: Database session
        contract_id: ID of the contract
        
    Returns:
        Remaining amount as Decimal
        
    Raises:
        NotFoundException: If contract not found
    """
    try:
        # Get contract
        contract = db.query(Contract).filter(Contract.contract_id == contract_id).first()
        if not contract:
            raise NotFoundException(f"Contract with ID {contract_id} not found")
        
        # Sum all payments
        total_paid = db.query(Payment).filter(
            Payment.contract_id == contract_id
        ).with_entities(
            db.func.sum(Payment.amount)
        ).scalar()
        
        total_paid = Decimal(total_paid) if total_paid else Decimal(0)
        contract_amount = Decimal(str(contract.amount))
        
        remaining = contract_amount - total_paid
        return max(remaining, Decimal(0))  # Don't return negative values
        
    except NotFoundException:
        raise
    except SQLAlchemyError as e:
        raise DatabaseException(f"Failed to calculate remaining amount: {str(e)}")


def validate_payment_amount(db: Session, contract_id: int, payment_amount: Decimal) -> bool:
    """
    Validate that payment amount doesn't exceed remaining amount.
    
    Args:
        db: Database session
        contract_id: ID of the contract
        payment_amount: Amount to validate
        
    Returns:
        True if valid
        
    Raises:
        ValidationException: If payment exceeds remaining amount
    """
    try:
        remaining = calculate_remaining_amount(db, contract_id)
        
        if payment_amount > remaining:
            raise ValidationException(
                f"Payment amount {payment_amount} exceeds remaining amount {remaining}"
            )
        
        return True
        
    except ValidationException:
        raise
    except SQLAlchemyError as e:
        raise DatabaseException(f"Failed to validate payment amount: {str(e)}")


def create_payment(db: Session, payment_data: PaymentCreate) -> Payment:
    """
    Create a new payment.
    
    Args:
        db: Database session
        payment_data: Payment creation data
        
    Returns:
        Created Payment object
        
    Raises:
        NotFoundException: If contract not found
        ValidationException: If payment amount exceeds remaining amount
        DuplicateException: If transaction reference already exists
        DatabaseException: If database operation fails
    """
    try:
        # Validate contract exists
        contract = db.query(Contract).filter(Contract.contract_id == payment_data.contract_id).first()
        if not contract:
            raise NotFoundException(f"Contract with ID {payment_data.contract_id} not found")
        
        # Validate payment amount doesn't exceed remaining amount
        validate_payment_amount(db, payment_data.contract_id, payment_data.amount)
        
        # Generate transaction reference if not provided
        transaction_ref = payment_data.transaction_reference
        if not transaction_ref:
            transaction_ref = generate_transaction_reference()
        
        # Check for duplicate transaction reference
        existing_payment = db.query(Payment).filter(
            Payment.transaction_reference == transaction_ref
        ).first()
        if existing_payment:
            raise DuplicateException(f"Payment with transaction reference '{transaction_ref}' already exists")
        
        # Create new payment
        payment_dict = payment_data.dict()
        payment_dict['transaction_reference'] = transaction_ref
        db_payment = Payment(**payment_dict)
        
        db.add(db_payment)
        db.commit()
        db.refresh(db_payment)
        
        # Update contract payment status
        _update_contract_payment_status(db, payment_data.contract_id)
        
        return db_payment
        
    except (NotFoundException, ValidationException, DuplicateException):
        raise
    except IntegrityError as e:
        db.rollback()
        if "transaction_reference" in str(e):
            raise DuplicateException("Transaction reference already exists")
        raise ValidationException(f"Invalid foreign key reference: {str(e)}")
    except SQLAlchemyError as e:
        db.rollback()
        raise DatabaseException(f"Failed to create payment: {str(e)}")


def _update_contract_payment_status(db: Session, contract_id: int) -> None:
    """
    Internal function to update contract payment status after payment.
    
    Args:
        db: Database session
        contract_id: ID of the contract
    """
    try:
        from app.services.contract_service import update_contract_payment_status
        update_contract_payment_status(db, contract_id)
    except Exception:
        # Don't fail the payment if status update fails
        pass


def get_payments_by_contract(db: Session, contract_id: int) -> List[Payment]:
    """
    Get all payments for a specific contract.
    
    Args:
        db: Database session
        contract_id: ID of the contract
        
    Returns:
        List of Payment objects
        
    Raises:
        NotFoundException: If contract not found
    """
    try:
        # Validate contract exists
        contract = db.query(Contract).filter(Contract.contract_id == contract_id).first()
        if not contract:
            raise NotFoundException(f"Contract with ID {contract_id} not found")
        
        return db.query(Payment).filter(Payment.contract_id == contract_id).all()
        
    except NotFoundException:
        raise
    except SQLAlchemyError as e:
        raise DatabaseException(f"Failed to retrieve payments by contract: {str(e)}")


def get_monthly_payment_report(db: Session, year: int, month: int) -> Dict:
    """
    Get monthly payment report with total payments and count.
    
    Args:
        db: Database session
        year: Year to filter
        month: Month to filter (1-12)
        
    Returns:
        Dictionary with payment statistics
        
    Raises:
        ValidationException: If month is invalid
    """
    try:
        if month < 1 or month > 12:
            raise ValidationException("Month must be between 1 and 12")
        
        # Get all payments for the month
        payments = db.query(Payment).filter(
            extract('year', Payment.payment_date) == year,
            extract('month', Payment.payment_date) == month
        ).all()
        
        # Calculate totals
        total_amount = sum(Decimal(str(p.amount)) for p in payments)
        
        return {
            "year": year,
            "month": month,
            "total_payments": len(payments),
            "total_amount": float(total_amount),
            "payments": payments
        }
        
    except ValidationException:
        raise
    except SQLAlchemyError as e:
        raise DatabaseException(f"Failed to generate monthly report: {str(e)}")
