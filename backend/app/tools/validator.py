import json
import os
from openai import AsyncOpenAI
from typing import Dict, Any, Tuple, List

async def validate_data_tool(extracted_text: str, document_type: str) -> Tuple[Dict[str, Any], List[str]]:
    """Validates and structures the extracted data, identifying warnings."""
    client = AsyncOpenAI(api_key=os.getenv("OPENAI_API_KEY"))
    
    # We use JSON mode or object extraction to get arbitrary key-values, 
    # but strict schemas require all properties defined. For arbitrary key/values 
    # we can use a stringified JSON value if additionalProperties causes strict mode errors, 
    # but instead we will just skip strict mode for this specific extraction to allow dynamic keys.
    response = await client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": f"You are a rigorous data validator. Document type is {document_type}."},
            {"role": "user", "content": f"Extract structured data from the following text and append warnings if important information typically found in this document type is missing. Output valid JSON with 'extracted_data' (object) and 'warnings' (array of strings).\n\nText:\n{extracted_text}"}
        ],
        response_format={"type": "json_object"}
    )
    
    result = json.loads(response.choices[0].message.content)
    return result.get("extracted_data", {}), result.get("warnings", [])
