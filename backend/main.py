from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

# allow frontend to talk to backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class JobRequest(BaseModel):
    job_description: str

@app.post("/analyze")
def analyze(job: JobRequest):
    return {
        "ats_score": 78,
        "missing_skills": ["Docker", "Linux"],
        "suggestions": [
            "Add AWS projects",
            "Use more measurable achievements",
            "Improve system design basics"
        ]
    }