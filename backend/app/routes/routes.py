from fastapi import APIRouter, Depends

from HireSenseNew.backend.app.routes.user import User
from app.utils.auth import get_current_user

router = APIRouter(
    prefix="/user",
    tags=["User"],
)


@router.get("/profile")
def get_profile(
    current_user: User = Depends(get_current_user),
):
    return {
        "id": current_user.id,
        "name": current_user.full_name,
        "email": current_user.email,
    }