from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from app.agent import run_agent_workflow
from app.models.schemas import UploadResponse

app = FastAPI(title="SmartSupport AI API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/analyze", response_model=UploadResponse)
async def analyze_document(file: UploadFile = File(...)):
    if not file:
        raise HTTPException(status_code=400, detail="No file provided")
    
    # Read file content for processing
    content = await file.read()
    
    if not content:
        raise HTTPException(status_code=400, detail="File is empty")
        
    try:
        # Run agentic workflow
        result = await run_agent_workflow(file.filename, content, file.content_type)
        return UploadResponse(message="Processed successfully", result=result)
    except ValueError as e:
        # Catch pydantic validation or logic errors
        import traceback
        traceback.print_exc()
        return UploadResponse(message="Processing error", error=str(e))
    except Exception as e:
        import traceback
        traceback.print_exc()
        return UploadResponse(message="Processing failed", error=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
