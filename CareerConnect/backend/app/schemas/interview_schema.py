from pydantic import BaseModel


class InterviewSchema(BaseModel):

    application_id: int
    interview_date: str
    interview_time: str
    interviewer: str
    meeting_link: str


class UpdateInterviewSchema(BaseModel):

    interview_date: str
    interview_time: str
    interviewer: str
    meeting_link: str
    status: str

    notes: str
    feedback: str
    result: str