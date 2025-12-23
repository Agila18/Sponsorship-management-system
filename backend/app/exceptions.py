from fastapi import HTTPException
from typing import Any, Optional


class NotFoundException(HTTPException):
    """Exception raised when a resource is not found."""
    
    def __init__(self, detail: str = "Resource not found"):
        self.status_code = 404
        self.detail = detail
        super().__init__(status_code=self.status_code, detail=self.detail)


class DuplicateException(HTTPException):
    """Exception raised when attempting to create a duplicate resource."""
    
    def __init__(self, detail: str = "Resource already exists"):
        self.status_code = 409
        self.detail = detail
        super().__init__(status_code=self.status_code, detail=self.detail)


class ValidationException(HTTPException):
    """Exception raised when validation fails."""
    
    def __init__(self, detail: str = "Validation error"):
        self.status_code = 422
        self.detail = detail
        super().__init__(status_code=self.status_code, detail=self.detail)


class DatabaseException(HTTPException):
    """Exception raised when a database operation fails."""
    
    def __init__(self, detail: str = "Database operation failed"):
        self.status_code = 500
        self.detail = detail
        super().__init__(status_code=self.status_code, detail=self.detail)
