from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.verification import Verification
from app.schemas.verification_schema import VerificationCreate

router = APIRouter()


@router.post("/create")
def create_verification(
    verification: VerificationCreate,
    db: Session = Depends(get_db)
):

    new_verification = Verification(
        company_name=verification.company_name,
        recruiter_name=verification.recruiter_name,
        status="PENDING"
    )

    db.add(new_verification)
    db.commit()

    return {
        "message": "Verification Request Submitted"
    }


@router.get("/")
def get_verifications(
    db: Session = Depends(get_db)
):
    return db.query(Verification).all()


@router.put("/approve/{verification_id}")
def approve_verification(
    verification_id: int,
    db: Session = Depends(get_db)
):

    verification = db.query(
        Verification
    ).filter(
        Verification.id == verification_id
    ).first()

    if not verification:
        return {
            "message": "Verification Not Found"
        }

    verification.status = "APPROVED"

    db.commit()

    return {
        "message": "Verification Approved"
    }


@router.put("/reject/{verification_id}")
def reject_verification(
    verification_id: int,
    db: Session = Depends(get_db)
):

    verification = db.query(
        Verification
    ).filter(
        Verification.id == verification_id
    ).first()

    if not verification:
        return {
            "message": "Verification Not Found"
        }

    verification.status = "REJECTED"

    db.commit()

    return {
        "message": "Verification Rejected"
    }


@router.delete("/{verification_id}")
def delete_verification(
    verification_id: int,
    db: Session = Depends(get_db)
):

    verification = db.query(
        Verification
    ).filter(
        Verification.id == verification_id
    ).first()

    if not verification:
        return {
            "message": "Verification Not Found"
        }

    db.delete(verification)
    db.commit()

    return {
        "message": "Verification Deleted"
    }