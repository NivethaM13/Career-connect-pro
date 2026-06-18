import os

from fastapi import APIRouter, Depends, UploadFile, File
from sqlalchemy.orm import Session
from fastapi.responses import FileResponse

from app.database.connection import get_db
from app.models.profile import Profile
from app.schemas.profile_schema import (
    ProfileSchema,
    UpdateProfileSchema
)

router = APIRouter()


@router.post("/create")
def create_profile(
    profile: ProfileSchema,
    db: Session = Depends(get_db)
):

    new_profile = Profile(
        user_id=1,
        phone=profile.phone,
        location=profile.location,
        skills=profile.skills,
        experience=profile.experience
    )

    db.add(new_profile)
    db.commit()
    db.refresh(new_profile)

    return {
        "message": "Profile Saved Successfully"
    }


@router.get("/resume-versions")
def get_resume_versions():

    folder = "uploads/resumes"

    files = os.listdir(folder)

    return {
        "resumes": files
    }


@router.get("/{user_id}")
def get_profile(
    user_id: int,
    db: Session = Depends(get_db)
):

    profile = db.query(Profile).filter(
        Profile.user_id == user_id
    ).first()

    if not profile:
        return {
            "message": "Profile Not Found"
        }

    return profile


@router.put("/{user_id}")
def update_profile(
    user_id: int,
    profile: UpdateProfileSchema,
    db: Session = Depends(get_db)
):

    db_profile = db.query(Profile).filter(
        Profile.user_id == user_id
    ).first()

    if not db_profile:
        return {
            "message": "Profile Not Found"
        }

    db_profile.phone = profile.phone
    db_profile.location = profile.location
    db_profile.skills = profile.skills
    db_profile.experience = profile.experience

    db.commit()

    return {
        "message": "Profile Updated Successfully"
    }


@router.post("/upload-photo")
async def upload_photo(
    file: UploadFile = File(...)
):

    file_path = f"uploads/photos/{file.filename}"

    with open(file_path, "wb") as buffer:
        buffer.write(await file.read())

    return {
        "message": "Photo Uploaded Successfully",
        "file": file.filename
    }


@router.post("/upload-resume")
async def upload_resume(
    file: UploadFile = File(...)
):

    file_path = f"uploads/resumes/{file.filename}"

    with open(file_path, "wb") as buffer:
        buffer.write(await file.read())

    return {
        "message": "Resume Uploaded Successfully",
        "file": file.filename
    }


@router.get("/download-resume/{filename}")
def download_resume(filename: str):

    file_path = f"uploads/resumes/{filename}"

    return FileResponse(
        path=file_path,
        filename=filename,
        media_type="application/pdf"
    )


@router.get("/preview-resume/{filename}")
def preview_resume(filename: str):

    file_path = f"uploads/resumes/{filename}"

    return FileResponse(
        path=file_path,
        media_type="application/pdf"
    )