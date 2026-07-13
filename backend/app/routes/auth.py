from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.user import UserCreate
from app.schemas.user import UserResponse

from app.schemas.login import LoginRequest
from app.schemas.login import LoginResponse

from app.services.auth_service import create_user
from app.services.auth_service import login_user

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"],
)


@router.post(
    "/register",
    response_model=UserResponse,
)
def register(
    user: UserCreate,
    db: Session = Depends(get_db),
):

    new_user = create_user(
        db,
        user,
    )

    if not new_user:
        raise HTTPException(
            status_code=400,
            detail="Email already exists",
        )

    return new_user


@router.post(
    "/login",
    response_model=LoginResponse,
)
def login(
    user: LoginRequest,
    db: Session = Depends(get_db),
):

    token = login_user(
        db,
        user,
    )

    if not token:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password",
        )

    return token