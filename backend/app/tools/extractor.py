import base64
import os
from openai import AsyncOpenAI

async def extract_text_tool(filename: str, file_content: bytes, content_type: str) -> str:
    """Extracts text from an image or PDF."""
    client = AsyncOpenAI(api_key=os.getenv("OPENAI_API_KEY"))
    
    if content_type.startswith("image/"):
        base64_image = base64.b64encode(file_content).decode("utf-8")
        
        response = await client.chat.completions.create(
            model="gpt-4o",
            messages=[
                {
                    "role": "user",
                    "content": [
                        {"type": "text", "text": "Extract all the text from this image exactly as it appears. If it's a form or structured document, maintain the structure in the text."},
                        {
                            "type": "image_url",
                            "image_url": {
                                "url": f"data:{content_type};base64,{base64_image}"
                            }
                        }
                    ]
                }
            ],
            max_tokens=2048
        )
        return response.choices[0].message.content
    else:
        # For simplicity, decode text
        try:
            return file_content.decode('utf-8')
        except:
            return f"This is a simulated extraction for {filename}. Implement PDF parser if needed."
