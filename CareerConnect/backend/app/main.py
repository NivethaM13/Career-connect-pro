from fastapi import FastAPI
from app.routes import auth
from app.models.skills import Skill
from app.routes import skills
from fastapi.middleware.cors import CORSMiddleware

from app.models.profile import Profile
from app.routes import profile
from app.routes import dashboard

from app.routes import payment
from app.routes import review

from app.routes import audit_log
from app.models.verification import Verification


from app.routes import verification

from app.routes import message
from app.routes import subscription

from app.routes import notification

from app.models.job_category import JobCategory
from app.routes import recommendation


from app.routes import company
from app.models.company import Company

from app.models.saved_job import SavedJob
from app.models.interview import Interview

from app.models.interview import Interview
from app.routes import interview

from app.routes import job_category
from app.models.job_category import JobCategory

from app.models.application import Application
from app.routes import application

from app.models.job import Job
from app.routes import job

from app.models.saved_job import SavedJob
from app.routes import saved_job

from app.models.experience import Experience
from app.routes import experience

from app.models.education import Education
from app.routes import education

from app.models.company import Company
from app.models.business_intelligence import BusinessIntelligence

from app.database.connection import Base, engine
from app.models.user import User

from app.routes import business_intelligence

Base.metadata.create_all(bind=engine)


app = FastAPI()

app.include_router(
    skills.router,
    prefix="/skills",
    tags=["Skills"]
)

app.include_router(
    education.router,
    prefix="/education",
    tags=["Education"]
)


app.include_router(
    verification.router,
    prefix="/verification",
    tags=["Verification"]
)


app.include_router(
    payment.router,
    prefix="/payment",
    tags=["Payment"]
)

app.include_router(
    message.router,
    prefix="/message",
    tags=["Message"]
)

app.include_router(
    business_intelligence.router,
    prefix="/business-intelligence",
    tags=["Business Intelligence"]
)


app.include_router(
    dashboard.router,
    prefix="/dashboard",
    tags=["Dashboard"]
)

app.include_router(
    audit_log.router,
    prefix="/audit-log",
    tags=["Audit Logs"]
)

app.include_router(
    subscription.router,
    prefix="/subscription",
    tags=["Subscription"]
)

app.include_router(
    experience.router,
    prefix="/experience",
    tags=["Experience"]
)

app.include_router(
    recommendation.router,
    prefix="/recommendation",
    tags=["Recommendations"]
)

app.include_router(
    notification.router,
    prefix="/notification",
    tags=["Notifications"]
)

app.include_router(
    interview.router,
    prefix="/interview",
    tags=["Interviews"]
)


app.include_router(
    saved_job.router,
    prefix="/saved-job",
    tags=["Saved Jobs"]
)

app.include_router(
    review.router,
    prefix="/review",
    tags=["Reviews"]
)

app.include_router(
    job.router,
    prefix="/job",
    tags=["Jobs"]
)

app.include_router(
    job_category.router,
    prefix="/job-category",
    tags=["Job Categories"]
)


app.include_router(
    application.router,
    prefix="/application",
    tags=["Applications"]
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(
    auth.router,
    prefix="/auth",
    tags=["Authentication"]
)


app.include_router(
    company.router,
    prefix="/company",
    tags=["Company"]
)


app.include_router(
    profile.router,
    prefix="/profile",
    tags=["Profile"]
)


@app.get("/")
def home():
    return {
        "message": "CareerConnect API Running"
    }