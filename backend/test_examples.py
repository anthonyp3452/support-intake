import asyncio
from app.agent import run_agent_workflow
import os

async def test_success_case():
    print("\n=== RUNNING SUCCESS CASE ===")
    content = "Lab Result Report\nPatient: John Doe\nHemoglobin: 14.2 g/dL.\nCholesterol: 180 mg/dL.\nEverything looks normal and within healthy ranges.".encode('utf-8')
    result = await run_agent_workflow("test_success.txt", content, "text/plain")
    print(f"Status: {result.status}")
    print(f"Summary: {result.summary}")
    print(f"Extracted: {result.extracted_data}")
    print(f"Warnings: {result.warnings}")

async def test_needs_review_case():
    print("\n=== RUNNING NEEDS REVIEW CASE ===")
    content = "Patient discharge form.\nNo notable diagnosis mentioned.\nDate of procedure is not filled out.".encode('utf-8')
    result = await run_agent_workflow("test_review.txt", content, "text/plain")
    print(f"Status: {result.status}")
    print(f"Warnings: {result.warnings}")
    print(f"Clarification Needed: {result.needs_clarification}")
    print(f"Questions: {result.clarifying_questions}")

async def test_error_case():
    print("\n=== RUNNING ERROR CASE ===")
    # Simulating empty content
    content = "".encode('utf-8')
    result = await run_agent_workflow("test_error.txt", content, "text/plain")
    print(f"Status: {result.status}")
    print(f"Error Warnings: {result.warnings}")

async def main():
    if not os.getenv("OPENAI_API_KEY"):
        print("Set OPENAI_API_KEY environment variable before running tests.")
        # We can still run, but API calls will throw error, demonstrating error handling
    await test_success_case()
    await test_needs_review_case()
    await test_error_case()

if __name__ == "__main__":
    asyncio.run(main())
