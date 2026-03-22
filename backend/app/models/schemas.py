from pydantic import BaseModel, Field
from typing import List, Dict, Any, Optional

class ToolTrace(BaseModel):
    tool: str
    reason: str
    success: bool

class AgentOutput(BaseModel):
    status: str = Field(..., description="Must be 'success', 'needs_review', or 'error'")
    document_type: str = Field(..., description="Type of document: lab_result | academic_document | medical_document | support_document | other | unknown")
    summary: str = Field(..., description="Summary of the document")
    extracted_data: Dict[str, Any] = Field(..., description="Key-value pairs extracted from the document")
    warnings: List[str] = Field(..., description="List of warnings or issues found during processing")
    needs_clarification: bool = Field(..., description="True if more information is needed from the user")
    clarifying_questions: List[str] = Field(..., description="Questions to ask the user if clarification is needed")
    tool_trace: List[ToolTrace] = Field(..., description="Trace of the tools executed")

class UploadResponse(BaseModel):
    message: str
    result: Optional[AgentOutput] = None
    error: Optional[str] = None
