from sqlalchemy.orm import Session

from app.models.user import User

from app.schemas.user import UserCreate

from app.utils.hashing import hash_password
from app.utils.hashing import verify_password

from app.utils.jwt_handler import create_access_token


def create_user(
    db: Session,
    user: UserCreate,
):

    existing_user = (
        db.query(User)
        .filter(User.email == user.email)
        .first()
    )

    if existing_user:
        return None

    new_user = User(
        full_name=user.full_name,
        email=user.email,
        password=hash_password(user.password),
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user


def login_user(
    db: Session,
    user_data,
):

    user = (
        db.query(User)
        .filter(User.email == user_data.email)
        .first()
    )

    if not user:
        return None

    if not verify_password(
        user_data.password,
        user.password,
    ):
        return None

    token = create_access_token(
        {
            "sub": user.email,
        }
    )

    return {
        "access_token": token,
        "token_type": "bearer",
    }