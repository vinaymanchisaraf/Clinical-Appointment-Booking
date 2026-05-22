from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/voice", tags=["Voice"])

class VoiceRequest(BaseModel):
    text: str

@router.post("/chat")
def voice_chat(request: VoiceRequest):

    user_message = request.text.lower()

    # MOCK AI RESPONSES

    if "appointment" in user_message:

        response = """
        Sure! I can help you book an appointment.
        Which specialist would you like to consult?
        """

    elif "cardiologist" in user_message:

        response = """
        Dr. Sharma is available tomorrow at 6 PM and 7 PM.
        Which slot would you prefer?
        """

    elif "hello" in user_message:

        response = "Hello 👋 How can I assist you today?"

    else:

        response = f"""
        I understood your request:
        '{request.text}'
        """

    return {
        "response": response
    }