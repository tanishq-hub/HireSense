import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

# 1. Initialize the app
app = FastAPI(title="HireSense API", version="1.0.0")

# 2. Setup CORS before mounting routes
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 3. Static Files
UPLOAD_DIR = "uploads"
if not os.path.exists(UPLOAD_DIR):
    os.makedirs(UPLOAD_DIR)
app.mount("/uploads", StaticFiles(directory=UPLOAD_DIR), name="uploads")

from app.routes.auth import router as auth_router
from app.routes.resume import router as resume_router
from app.routes.user import router as user_router

app.include_router(auth_router)
app.include_router(resume_router)
app.include_router(user_router)

# 5. Database Initialization
from app.database.database import Base, engine
Base.metadata.create_all(bind=engine)

@app.get("/")
def root():
    return {"message": "HireSense Backend Running"}