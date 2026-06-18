from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.business_intelligence import BusinessIntelligence
from app.schemas.business_intelligence_schema import (
    BusinessIntelligenceSchema,
    UpdateBusinessIntelligenceSchema
)

router = APIRouter()


@router.post("/create")
def create_metric(
    metric: BusinessIntelligenceSchema,
    db: Session = Depends(get_db)
):

    new_metric = BusinessIntelligence(
        metric_name=metric.metric_name,
        metric_value=metric.metric_value,
        category=metric.category
    )

    db.add(new_metric)
    db.commit()

    return {
        "message": "Metric Added Successfully"
    }


@router.get("/")
def get_metrics(
    db: Session = Depends(get_db)
):

    return db.query(
        BusinessIntelligence
    ).all()


@router.put("/{metric_id}")
def update_metric(
    metric_id: int,
    metric: UpdateBusinessIntelligenceSchema,
    db: Session = Depends(get_db)
):

    db_metric = db.query(
        BusinessIntelligence
    ).filter(
        BusinessIntelligence.id == metric_id
    ).first()

    if not db_metric:
        return {
            "message": "Metric Not Found"
        }

    db_metric.metric_name = metric.metric_name
    db_metric.metric_value = metric.metric_value
    db_metric.category = metric.category

    db.commit()

    return {
        "message": "Metric Updated Successfully"
    }


@router.delete("/{metric_id}")
def delete_metric(
    metric_id: int,
    db: Session = Depends(get_db)
):

    db_metric = db.query(
        BusinessIntelligence
    ).filter(
        BusinessIntelligence.id == metric_id
    ).first()

    if not db_metric:
        return {
            "message": "Metric Not Found"
        }

    db.delete(db_metric)
    db.commit()

    return {
        "message": "Metric Deleted Successfully"
    }