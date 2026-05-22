import os

from pathlib import Path
from dotenv import load_dotenv
from openai import OpenAI

env_path = Path(__file__).resolve().parent.parent.parent / '.env'

load_dotenv(dotenv_path=env_path)

client = OpenAI(
    api_key=os.getenv("OPENAI_API_KEY")
)

class LLMService:

    def generate_response(self, prompt):

        try:

            completion = client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[
                    {
                        "role": "system",
                        "content": """
                        You are a multilingual healthcare AI assistant.
                        """
                    },
                    {
                        "role": "user",
                        "content": prompt
                    }
                ]
            )

            return completion.choices[0].message.content

        except Exception as e:

            print("OPENAI ERROR:", str(e))

            return "AI service temporarily unavailable."