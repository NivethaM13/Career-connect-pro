from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.company import Company
from app.schemas.company_schema import (
    CompanySchema,
    UpdateCompanySchema
)

router = APIRouter()


@router.post("/create")
def create_company(
    company: CompanySchema,
    db: Session = Depends(get_db)
):

    new_company = Company(
        company_name=company.company_name,
        industry=company.industry,
        location=company.location,
        website=company.website,
        email=company.email,
        phone=company.phone,
        company_size=company.company_size,
        description=company.description,
        logo="",
        created_by=1
    )

    db.add(new_company)
    db.commit()
    db.refresh(new_company)

    return {
        "message": "Company Created Successfully"
    }


@router.get("/")
def get_companies(
    db: Session = Depends(get_db)
):

    companies = db.query(Company).all()

    return companies


@router.put("/{company_id}")
def update_company(
    company_id: int,
    company: UpdateCompanySchema,
    db: Session = Depends(get_db)
):

    db_company = db.query(Company).filter(
        Company.id == company_id
    ).first()

    if not db_company:
        return {
            "message": "Company Not Found"
        }

    db_company.company_name = company.company_name
    db_company.industry = company.industry
    db_company.location = company.location
    db_company.website = company.website
    db_company.email = company.email
    db_company.phone = company.phone
    db_company.company_size = company.company_size
    db_company.description = company.description

    db.commit()

    return {
        "message": "Company Updated Successfully"
    }


@router.delete("/{company_id}")
def delete_company(
    company_id: int,
    db: Session = Depends(get_db)
):

    db_company = db.query(Company).filter(
        Company.id == company_id
    ).first()

    if not db_company:
        return {
            "message": "Company Not Found"
        }

    db.delete(db_company)
    db.commit()

    return {
        "message": "Company Deleted Successfully"
    }