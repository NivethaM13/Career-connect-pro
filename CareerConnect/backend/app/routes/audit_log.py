from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.audit_log import AuditLog
from app.schemas.audit_log_schema import (
    AuditLogSchema,
    UpdateAuditLogSchema
)

router = APIRouter()


@router.post("/create")
def create_audit_log(
    audit_log: AuditLogSchema,
    db: Session = Depends(get_db)
):

    new_log = AuditLog(
        user_id=audit_log.user_id,
        action=audit_log.action,
        module_name=audit_log.module_name,
        description=audit_log.description
    )

    db.add(new_log)
    db.commit()

    return {
        "message": "Audit Log Added Successfully"
    }


@router.get("/")
def get_audit_logs(
    db: Session = Depends(get_db)
):

    return db.query(AuditLog).all()


@router.put("/{log_id}")
def update_audit_log(
    log_id: int,
    audit_log: UpdateAuditLogSchema,
    db: Session = Depends(get_db)
):

    db_log = db.query(AuditLog).filter(
        AuditLog.id == log_id
    ).first()

    if not db_log:
        return {
            "message": "Audit Log Not Found"
        }

    db_log.action = audit_log.action
    db_log.module_name = audit_log.module_name
    db_log.description = audit_log.description

    db.commit()

    return {
        "message": "Audit Log Updated Successfully"
    }


@router.delete("/{log_id}")
def delete_audit_log(
    log_id: int,
    db: Session = Depends(get_db)
):

    db_log = db.query(AuditLog).filter(
        AuditLog.id == log_id
    ).first()

    if not db_log:
        return {
            "message": "Audit Log Not Found"
        }

    db.delete(db_log)
    db.commit()

    return {
        "message": "Audit Log Deleted Successfully"
    }