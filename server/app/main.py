from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes.appointment import router as appointment_router
from app.api.routes.voice import router as voice_router
from app.api.routes.campaigns import router as campaigns_router
from app.api.routes.memory import router as memory_router

app = FastAPI(
    title="Voice AI Agent API",
    description="Real-Time Multilingual Clinical Appointment AI",
    version="1.0.0"
)



app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(appointment_router)
app.include_router(voice_router)
app.include_router(campaigns_router)
app.include_router(memory_router)

@app.get("/")
def root():
    return {
        "message": "Voice AI Agent Backend Running"
    }

# HEALTH CHECK

@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }