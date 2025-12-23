import re
import uuid
from datetime import datetime
from typing import Optional


def generate_transaction_reference() -> str:
    """
    Generate a unique transaction reference.
    Format: TXN-{timestamp}-{uuid}
    
    Returns:
        str: Unique transaction reference
    """
    timestamp = datetime.now().strftime("%Y%m%d%H%M%S")
    unique_id = str(uuid.uuid4())[:8]
    return f"TXN-{timestamp}-{unique_id}"


def validate_email(email: str) -> bool:
    """
    Validate email address format.
    
    Args:
        email: Email address to validate
        
    Returns:
        bool: True if valid, False otherwise
    """
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return bool(re.match(pattern, email))


def format_date(date: datetime, format_string: str = "%Y-%m-%d") -> str:
    """
    Format datetime object to string.
    
    Args:
        date: Datetime object to format
        format_string: Desired format (default: YYYY-MM-DD)
        
    Returns:
        str: Formatted date string
    """
    if not isinstance(date, datetime):
        raise ValueError("Input must be a datetime object")
    return date.strftime(format_string)


def calculate_pending_amount(total_amount: float, paid_amount: float) -> float:
    """
    Calculate pending amount for sponsorship.
    
    Args:
        total_amount: Total sponsorship amount
        paid_amount: Amount already paid
        
    Returns:
        float: Pending amount (rounded to 2 decimal places)
    """
    if total_amount < 0 or paid_amount < 0:
        raise ValueError("Amounts cannot be negative")
    
    if paid_amount > total_amount:
        raise ValueError("Paid amount cannot exceed total amount")
    
    pending = total_amount - paid_amount
    return round(pending, 2)
