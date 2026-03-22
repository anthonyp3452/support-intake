import json
import os
from openai import AsyncOpenAI
from typing import Tuple, List

async def generate_clarification_questions_tool(warnings: List[str]) -> Tuple[bool, List[str]]:
    """Generates clarification questions if warnings indicate missing or ambiguous data."""
    if not warnings:
        return False, []
        
    client = AsyncOpenAI(api_key=os.getenv("OPENAI_API_KEY"))
    
    schema = {
        "name": "clarification",
        "schema": {
            "type": "object",
            "properties": {
                "needs_clarification": {"type": "boolean"},
                "questions": {
                    "type": "array",
                    "items": {"type": "string"}
                }
            },
            "required": ["needs_clarification", "questions"],
            "additionalProperties": False
        },
        "strict": True
    }
    
    response = await client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": "You are a support agent analyzing document extraction warnings."},
            {"role": "user", "content": f"Based on the following warnings, do we need user clarification? If yes, generate up to 3 questions. Warnings: {json.dumps(warnings)}"}
        ],
        response_format={"type": "json_schema", "json_schema": schema}
    )
    
    result = json.loads(response.choices[0].message.content)
    return result.get("needs_clarification", False), result.get("questions", [])
