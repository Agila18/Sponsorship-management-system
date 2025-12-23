"""
Routes package for API endpoints.
This module exports all routers.
"""

from app.routes import sponsor, match, contract, payment, dashboard

__all__ = ["sponsor", "match", "contract", "payment", "dashboard"]
