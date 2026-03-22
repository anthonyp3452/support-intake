# SmartSupport AI

A complete, agentic AI document analysis system. Built with React (Vite+Tailwind) for the frontend and Python (FastAPI+OpenAI) for the backend.

## Architecture

This project strictly separates the Presentation (Frontend) and Agentic intelligence (Backend) layers.
- **Frontend Layer**: A robust React interface for document uploads, featuring loading states, a clean UI using Lucide Icons, and formatted displays of structured JSON using Tailwind.
- **Backend API**: The entry point for processing (`/api/analyze`), managing fast concurrent requests via FastAPI.
- **Agentic Workflow Layer**: Instead of a monolithic LLM prompt, this system orchestrates multiple 'Tools' through explicit programmatic steps, determining intermediate status flags and conditional logic before deciding whether it `needs_review`, finished with `success`, or hit an `error`. 
- **Tools**:
  - `extract_text_tool`: Handles Optical Character Recognition + parsing using LLM vision context.
  - `classify_document_tool`: Assigns exact enumerations (e.g. lab_result, etc.) based on early text reads.
  - `validate_data_tool`: Discovers structure, highlights warnings, and structures JSON.
  - `generate_clarification_questions_tool`: Invoked dynamically if the preceding validator produces warnings or ambiguity.

## How to Run

### Backend
1. Open a terminal in the `backend` directory.
2. Initialize virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Set your `OPENAI_API_KEY` in environment variables:
   ```bash
   set OPENAI_API_KEY=your_key_here
   ```
5. Run the API:
   ```bash
   python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
   ```

### Frontend
1. Open a new terminal in the `frontend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite dev server:
   ```bash
   npm run dev
   ```
4. Open your browser at `http://localhost:5173/`.
