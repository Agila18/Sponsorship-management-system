from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from app.exceptions import (
    NotFoundException,
    DuplicateException,
    ValidationException,
    DatabaseException
)
from app.routes import sponsor, match, contract, payment, dashboard

# Create FastAPI instance
app = FastAPI(
    title="Sponsorship Management System",
    description="API for managing sponsorships, sponsors, and transactions",
    version="1.0.0"
)

# Include routers
app.include_router(sponsor.router)
app.include_router(match.router)
app.include_router(contract.router)
app.include_router(payment.router)
app.include_router(dashboard.router)

# Configure CORS middleware (allow all origins for development)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Exception handlers
@app.exception_handler(NotFoundException)
async def not_found_exception_handler(request: Request, exc: NotFoundException):
    return JSONResponse(
        status_code=exc.status_code,
        content={"detail": exc.detail}
    )


@app.exception_handler(DuplicateException)
async def duplicate_exception_handler(request: Request, exc: DuplicateException):
    return JSONResponse(
        status_code=exc.status_code,
        content={"detail": exc.detail}
    )


@app.exception_handler(ValidationException)
async def validation_exception_handler(request: Request, exc: ValidationException):
    return JSONResponse(
        status_code=exc.status_code,
        content={"detail": exc.detail}
    )


@app.exception_handler(DatabaseException)
async def database_exception_handler(request: Request, exc: DatabaseException):
    return JSONResponse(
        status_code=exc.status_code,
        content={"detail": exc.detail}
    )


# Root endpoint
@app.get("/")
async def root():
    """Root endpoint returning API information."""
    return {"message": "Sponsorship Management API"}


# Health check endpoint
@app.get("/health")
async def health_check():
    """Health check endpoint for monitoring."""
    return {
        "status": "healthy",
        "service": "Sponsorship Management System",
        "version": "1.0.0"
    }
