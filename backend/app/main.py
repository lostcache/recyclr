from fastapi import FastAPI, UploadFile, File, HTTPException
import os
import shutil
from app.services.vision import VisionService

app = FastAPI()
vision_service = VisionService()

UPLOAD_DIR = "uploads"
if not os.path.exists(UPLOAD_DIR):
    os.makedirs(UPLOAD_DIR)

@app.get("/")
def read_root():
    return {"message": "Welcome to Recyclr API"}

@app.get("/health")
def read_health():
    return {"status": "ok"}

@app.post("/upload")
async def upload_image(file: UploadFile = File(...)):
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image")
    
    file_path = os.path.join(UPLOAD_DIR, file.filename)
    
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
        
    classification = vision_service.classify(file_path)
        
    return {
        "filename": file.filename,
        "message": f"File {file.filename} successfully uploaded and classified",
        "classification": classification
    }
