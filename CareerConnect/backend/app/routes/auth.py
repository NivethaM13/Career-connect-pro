from fastapi import APIRouter, Depends
from app.schemas.auth_schema import RegisterSchema, LoginSchema

from app.utils.auth import verify_password, create_access_token

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.user import User

from app.utils.auth import verify_token
from app.utils.auth import hash_password

from app.utils.auth import require_role

router = APIRouter()

@router.post("/register")
def register(
    user: RegisterSchema,
    db: Session = Depends(get_db)
):

    new_user = User(
        name=user.name,
        email=user.email,
        password=hash_password(user.password),
        role=user.role
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {
        "message": "User Registered Successfully"
    }


@router.post("/login")
def login(
    user: LoginSchema,
    db: Session = Depends(get_db)
):

    db_user = db.query(User).filter(
        User.email == user.email
    ).first()

    if not db_user:
        return {
            "message": "Invalid Email"
        }

    if not verify_password(
        user.password,
        db_user.password
    ):
        return {
            "message": "Invalid Password"
        }

    token = create_access_token(
        {
            "email": db_user.email,
            "role": db_user.role
        }
    )

    return {
        "access_token": token,
        "token_type": "bearer"
    }


@router.get("/me")
def get_current_user(
    user = Depends(verify_token)
):
    return {
        "user": user
    }


@router.get("/recruiter-dashboard")
def recruiter_dashboard(
    user = Depends(
        require_role("RECRUITER")
    )
):
    return {
        "message": "Welcome Recruiter"
    }

@router.post("/logout")
def logout():
    return {
        "message": "Logout Successful"
    }