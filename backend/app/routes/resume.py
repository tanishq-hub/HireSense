from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from sqlalchemy.orm import Session
from app.database.database import get_db
from app.models.user import User
from app.models.resume import Resume
from app.utils.auth import get_current_user
from app.schemas.resume import ResumeResponse
from app.services.resume_service import upload_resume

router = APIRouter(
    prefix="/resume",
    tags=["Resume"],
)

# NEW ROUTE: Fetch list of resumes for the logged-in user
@router.get("/list")
def list_resumes(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    resumes = db.query(Resume).filter(Resume.user_id == current_user.id).all()
    
    history = [
        {
            "id": r.id,
            "name": r.file_name,     
            "file_url": r.file_path, 
            "uploaded_at": r.uploaded_at
        } 
        for r in resumes
    ]
    return {"current": history[0] if history else None, "history": history}

@router.post("/upload", response_model=ResumeResponse)
def upload_resume_route(
    current_user: User = Depends(get_current_user),
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
):
    return upload_resume(
        db=db,
        user_id=current_user.id,
        file=file,
    )
