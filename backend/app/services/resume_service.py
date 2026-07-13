import os
import uuid
import datetime

from fastapi import UploadFile
from sqlalchemy.orm import Session
from app.models.resume import Resume

UPLOAD_DIR = "uploads/resumes"

# Ensure the directory exists
os.makedirs(UPLOAD_DIR, exist_ok=True)

def upload_resume(
    db: Session,
    user_id: int,
    file: UploadFile,
):
    # 1. Generate unique filename and path
    file_extension = os.path.splitext(file.filename)[1]
    unique_filename = f"{uuid.uuid4()}{file_extension}"
    file_path = os.path.join(UPLOAD_DIR, unique_filename)

    # 2. Save the file locally
    with open(file_path, "wb") as buffer:
        buffer.write(file.file.read())

    # 3. Create record in database
    # Assuming 'version' and 'ats_score' are handled in your Model defaults
    resume = Resume(
        user_id=user_id,
        file_name=file.filename,
        file_type=file.content_type,
        file_path=file_path,
    )
    
    db.add(resume)
    db.commit()
    db.refresh(resume)

    # 4. Return dictionary matching your ResumeResponse schema
    return {
        "id": resume.id,
        "name": resume.file_name,
        # Use getattr with a default if these fields aren't in your model yet
        "version": getattr(resume, 'version', 1), 
        "uploaded_at": str(getattr(resume, 'uploaded_at', datetime.datetime.now())),
        "ats_score": float(getattr(resume, 'ats_score', 0.0)),
        "file_url": f"http://192.168.0.102:8000/{file_path.replace(os.sep, '/')}"
    }