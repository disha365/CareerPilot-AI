from pydantic import BaseModel


class JobDescriptionRequest(BaseModel):
    job_description: str


class MatchRequest(BaseModel):
    job_description: str


class ApplicationCreate(BaseModel):
    company: str
    role: str
    status: str


class ApplicationUpdate(BaseModel):
    status: str