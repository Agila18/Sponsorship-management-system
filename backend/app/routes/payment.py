from fastapi import APIRouter, Depends, Query, Path, status
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.schemas.payment import PaymentCreate, PaymentResponse
from app.services import payment_service

# Create router
router = APIRouter(
    prefix="/payments",
    tags=["payments"]
)


@router.get("/", response_model=List[PaymentResponse], status_code=status.HTTP_200_OK)
def list_payments(
    skip: int = Query(0, ge=0, description="Number of records to skip"),
    limit: int = Query(100, ge=1, le=1000, description="Maximum number of records to return"),
    db: Session = Depends(get_db)
):
    """
    Get all payments with pagination.
    
    - **skip**: Number of records to skip (default: 0)
    - **limit**: Maximum number of records to return (default: 100, max: 1000)
    """
    payments = payment_service.get_all_payments(db, skip=skip, limit=limit)
    return payments


@router.get("/contract/{contract_id}", response_model=List[PaymentResponse], status_code=status.HTTP_200_OK)
def get_payments_by_contract(
    contract_id: int,
    db: Session = Depends(get_db)
):
    """
    Get all payments for a specific contract.
    
    - **contract_id**: ID of the contract
    """
    payments = payment_service.get_payments_by_contract(db, contract_id)
    return payments


@router.get("/report/{year}/{month}", status_code=status.HTTP_200_OK)
def get_monthly_payment_report(
    year: int,
    month: int = Path(..., ge=1, le=12, description="Month (1-12)"),
    db: Session = Depends(get_db)
):
    """
    Get monthly payment report with total payments and count.
    
    - **year**: Year to filter
    - **month**: Month to filter (1-12)
    
    Returns summary statistics and detailed payment list.
    """
    report = payment_service.get_monthly_payment_report(db, year, month)
    return report


@router.get("/{payment_id}", response_model=PaymentResponse, status_code=status.HTTP_200_OK)
def get_payment(
    payment_id: int,
    db: Session = Depends(get_db)
):
    """
    Get a payment by ID with contract details.
    
    - **payment_id**: ID of the payment to retrieve
    """
    payment = payment_service.get_payment_by_id(db, payment_id)
    return payment


@router.get("/contract/{contract_id}/remaining", status_code=status.HTTP_200_OK)
def get_remaining_amount(
    contract_id: int,
    db: Session = Depends(get_db)
):
    """
    Calculate the remaining amount for a contract.
    
    - **contract_id**: ID of the contract
    
    Returns the difference between contract amount and total payments.
    """
    remaining = payment_service.calculate_remaining_amount(db, contract_id)
    return {
        "contract_id": contract_id,
        "remaining_amount": float(remaining)
    }


@router.post("/", response_model=PaymentResponse, status_code=status.HTTP_201_CREATED)
def create_payment(
    payment_data: PaymentCreate,
    db: Session = Depends(get_db)
):
    """
    Create a new payment with validation.
    
    Validates:
    - Contract exists
    - Payment amount doesn't exceed remaining amount
    - Payment date is not in the future
    - Amount is greater than 0
    
    Features:
    - Auto-generates unique transaction reference if not provided
    - Automatically updates contract payment status (Pending/Partial/Paid)
    """
    payment = payment_service.create_payment(db, payment_data)
    return payment
