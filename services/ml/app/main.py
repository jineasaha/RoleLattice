from datetime import datetime, timezone

from fastapi import FastAPI
from pydantic import BaseModel


class HealthStatus(BaseModel):
    service: str
    status: str
    timestamp: datetime


app = FastAPI(title="RoleLattice ML service", version="0.0.0")


@app.get("/health/live", response_model=HealthStatus)
def live() -> HealthStatus:
    return HealthStatus(service="ml", status="ok", timestamp=datetime.now(timezone.utc))


@app.get("/health/ready", response_model=HealthStatus)
def ready() -> HealthStatus:
    # Model loading begins in a later phase.
    return live()
