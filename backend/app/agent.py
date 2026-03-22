import traceback
from typing import Dict, Any, List
from app.models.schemas import AgentOutput, ToolTrace
from app.tools.extractor import extract_text_tool
from app.tools.classifier import classify_document_tool
from app.tools.validator import validate_data_tool
from app.tools.clarifier import generate_clarification_questions_tool

async def run_agent_workflow(filename: str, file_content: bytes, content_type: str) -> AgentOutput:
    """
    Executes the agentic workflow using the defined tools.
    The flow is explicitly defined to meet requirements:
    1. Extract text
    2. Classify document
    3. Validate data
    4. Clarification step
    5. Final decision
    """
    tool_trace: List[ToolTrace] = []
    
    # Tool 1: Extract Text
    extracted_text = ""
    try:
        extracted_text = await extract_text_tool(filename, file_content, content_type)
        tool_trace.append(ToolTrace(tool="extract_text_tool", reason="Extract content for analysis", success=True))
    except Exception as e:
        tool_trace.append(ToolTrace(tool="extract_text_tool", reason=str(e), success=False))
        return AgentOutput(
            status="error",
            document_type="unknown",
            summary="",
            extracted_data={},
            warnings=[f"Failed to extract text: {e}"],
            needs_clarification=False,
            clarifying_questions=[],
            tool_trace=tool_trace
        )

    if not extracted_text.strip():
        # Text empty
        return AgentOutput(
            status="error",
            document_type="unknown",
            summary="",
            extracted_data={},
            warnings=["Extracted text is empty."],
            needs_clarification=False,
            clarifying_questions=[],
            tool_trace=tool_trace
        )

    # Tool 2: Classify Document
    document_type = "unknown"
    try:
        document_type = await classify_document_tool(extracted_text)
        tool_trace.append(ToolTrace(tool="classify_document_tool", reason="Determine document categorization", success=True))
    except Exception as e:
        tool_trace.append(ToolTrace(tool="classify_document_tool", reason=str(e), success=False))

    # Tool 3: Validate and Structure Data using LLM
    extracted_data = {}
    warnings = []
    try:
        extracted_data, warnings = await validate_data_tool(extracted_text, document_type)
        tool_trace.append(ToolTrace(tool="validate_data_tool", reason="Extract key entities and validate complete information", success=True))
    except Exception as e:
        tool_trace.append(ToolTrace(tool="validate_data_tool", reason=str(e), success=False))
        warnings.append(f"Validation step failed: {e}")

    # Tool 4: Generate Clarification Questions
    needs_clarification = False
    clarifying_questions = []
    try:
        needs_clarification, clarifying_questions = await generate_clarification_questions_tool(warnings)
        tool_trace.append(ToolTrace(tool="generate_clarification_questions_tool", reason="Check if user input is needed for missing info", success=True))
    except Exception as e:
        tool_trace.append(ToolTrace(tool="generate_clarification_questions_tool", reason=str(e), success=False))

    # Determine status
    if len(warnings) > 0 or needs_clarification:
        status = "needs_review"
    else:
        status = "success"

    # Quick summary
    summary = f"Processed a '{document_type}' document containing {len(extracted_text)} extracted characters and {len(extracted_data)} extracted data points."

    return AgentOutput(
        status=status,
        document_type=document_type,
        summary=summary,
        extracted_data=extracted_data,
        warnings=warnings,
        needs_clarification=needs_clarification,
        clarifying_questions=clarifying_questions,
        tool_trace=tool_trace
    )
