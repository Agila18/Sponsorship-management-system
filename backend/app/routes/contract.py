from fastapi import APIRouter, Depends, Query, status
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.schemas.contract import ContractCreate, ContractUpdate, ContractResponse
from app.services import contract_service
from app.models.contract import PaymentStatus

# Create router
router = APIRouter(
    prefix="/contracts",
    tags=["contracts"]
)


@router.get("/", response_model=List[ContractResponse], status_code=status.HTTP_200_OK)
def list_contracts(
    skip: int = Query(0, ge=0, description="Number of records to skip"),
    limit: int = Query(100, ge=1, le=1000, description="Maximum number of records to return"),
    db: Session = Depends(get_db)
):
    """
    Get all contracts with pagination, including sponsor and match details.
    
    - **skip**: Number of records to skip (default: 0)
    - **limit**: Maximum number of records to return (default: 100, max: 1000)
    """
    contracts = contract_service.get_all_contracts(db, skip=skip, limit=limit)
    return contracts


@router.get("/sponsor/{sponsor_id}", response_model=List[ContractResponse], status_code=status.HTTP_200_OK)
def get_contracts_by_sponsor(
    sponsor_id: int,
    db: Session = Depends(get_db)
):
    """
    Get all contracts for a specific sponsor.
    
    - **sponsor_id**: ID of the sponsor
    """
    contracts = contract_service.get_contracts_by_sponsor(db, sponsor_id)
    return contracts


@router.get("/match/{match_id}", response_model=List[ContractResponse], status_code=status.HTTP_200_OK)
def get_contracts_by_match(
    match_id: int,
    db: Session = Depends(get_db)
):
    """
    Get all contracts for a specific match.
    
    - **match_id**: ID of the match
    """
    contracts = contract_service.get_contracts_by_match(db, match_id)
    return contracts


@router.get("/status/{status}", response_model=List[ContractResponse], status_code=status.HTTP_200_OK)
def get_contracts_by_status(
    status: PaymentStatus,
    db: Session = Depends(get_db)
):
    """
    Get all contracts with a specific payment status.
    
    - **status**: Payment status (Pending, Paid, Partial, Cancelled)
    """
    contracts = contract_service.get_contracts_by_status(db, status)
    return contracts


@router.get("/{contract_id}", response_model=ContractResponse, status_code=status.HTTP_200_OK)
def get_contract(
    contract_id: int,
    db: Session = Depends(get_db)
):
    """
    Get a contract by ID with sponsor and match details.
    
    - **contract_id**: ID of the contract to retrieve
    """
    contract = contract_service.get_contract_by_id(db, contract_id)
    return contract


@router.get("/{contract_id}/paid-amount", status_code=status.HTTP_200_OK)
def get_contract_paid_amount(
    contract_id: int,
    db: Session = Depends(get_db)
):
    """
    Calculate the total paid amount for a contract.
    
    - **contract_id**: ID of the contract
    
    Returns the sum of all payments made against this contract.
    """
    paid_amount = contract_service.calculate_contract_paid_amount(db, contract_id)
    return {
        "contract_id": contract_id,
        "paid_amount": float(paid_amount)
    }


@router.post("/{contract_id}/update-payment-status", response_model=ContractResponse, status_code=status.HTTP_200_OK)
def update_payment_status(
    contract_id: int,
    db: Session = Depends(get_db)
):
    """
    Auto-update contract payment status based on payments.
    
    - **contract_id**: ID of the contract
    
    Calculates total payments and updates status:
    - Paid: Total payments >= contract amount
    - Partial: Total payments > 0 but < contract amount
    - Pending: No payments
    """
    contract = contract_service.update_contract_payment_status(db, contract_id)
    return contract


@router.post("/", response_model=ContractResponse, status_code=status.HTTP_201_CREATED)
def create_contract(
    contract_data: ContractCreate,
    db: Session = Depends(get_db)
):
    """
    Create a new contract.
    
    Validates:
    - Sponsor exists
    - Match exists
    - Contract amount is greater than 0
    
    Initial payment_status is set to 'Pending'.
    """
    contract = contract_service.create_contract(db, contract_data)
    return contract


@router.put("/{contract_id}", response_model=ContractResponse, status_code=status.HTTP_200_OK)
def update_contract(
    contract_id: int,
    contract_data: ContractUpdate,
    db: Session = Depends(get_db)
):
    """
    Update an existing contract.
    
    - **contract_id**: ID of the contract to update
    - All fields are optional, only provided fields will be updated
    - Can update payment_status manually if needed
    """
    contract = contract_service.update_contract(db, contract_id, contract_data)
    return contract


@router.delete("/{contract_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_contract(
    contract_id: int,
    db: Session = Depends(get_db)
):
    """
    Delete a contract.
    
    - **contract_id**: ID of the contract to delete
    - Returns 204 No Content on success
    - Cascades to delete all associated payments
    """
    contract_service.delete_contract(db, contract_id)
    return None
