from fastapi import APIRouter, Depends, HTTPException
from app.services.ai_service import analyze_resume_with_ai
from app.database import get_db
# ... import your dependencies ...

router = APIRouter()

@router.post("/analyze-ats")
async def analyze_ats(resume_id: int, db: Session = Depends(get_db)):
    # 1. Fetch resume from DB
    resume = db.query(Resume).filter(Resume.id == resume_id).first()
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")
    
    # 2. Extract text (You will need a function to read your PDF file)
    resume_text = extract_text_from_pdf(resume.file_path) 
    
    # 3. Call AI Service
    analysis = await analyze_resume_with_ai(resume_text, "ATS")
    
    return {"analysis": analysis}