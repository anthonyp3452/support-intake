import os
import json
from openai import AsyncOpenAI

async def classify_document_tool(extracted_text: str) -> str:
    """Classifies the document based on its extracted text."""
    client = AsyncOpenAI(api_key=os.getenv("OPENAI_API_KEY"))
    
    response = await client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": "You are an expert document classifier."},
            {"role": "user", "content": f"Classify the following text into one of these categories: lab_result, academic_document, medical_document, support_document, other, unknown.\n\nText: {extracted_text[:1000]}"}
        ],
        response_format={
            "type": "json_schema", 
            "json_schema": {
                "name": "classifier", 
                "schema": {
                    "type": "object", 
                    "properties": {
                        "document_type": {
                            "type": "string", 
                            "enum": ["lab_result", "academic_document", "medical_document", "support_document", "other", "unknown"]
                        }
                    }, 
                    "required": ["document_type"],
                    "additionalProperties": False
                },
                "strict": True
            }
        }
    )
    
    result = json.loads(response.choices[0].message.content)
    return result.get("document_type", "unknown")
