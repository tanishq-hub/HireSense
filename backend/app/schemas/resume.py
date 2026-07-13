from pydantic import BaseModel
from typing import Optional

class ResumeResponse(BaseModel):
    id: int
    name: str
    version: int
    uploaded_at: str
    ats_score: float
    file_url: str

    class Config:
        from_attributes = True