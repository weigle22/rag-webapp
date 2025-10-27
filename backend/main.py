from fastapi import FastAPI, File, UploadFile, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import os
from rag_engine import ask_question

UPLOAD_DIR = "data"
os.makedirs(UPLOAD_DIR, exist_ok=True)

app = FastAPI()

# Allow frontend access (CORS)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/upload")
async def upload_pdf(file: UploadFile = File(...)):
    file_location = os.path.join(UPLOAD_DIR, file.filename)
    with open(file_location, "wb") as f:
        f.write(await file.read())
    return {"filename": file.filename}


@app.post("/ask")
async def ask_pdf_question(filename: str = Form(...), question: str = Form(...)):
    try:
        answer = ask_question(filename, question)
        return {"answer": answer}
    except Exception as e:
        import traceback
        traceback.print_exc()  # Add this line to print the full traceback in console
        return JSONResponse(status_code=500, content={"error": str(e)})
