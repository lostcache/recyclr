from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import os
import shutil
from app.services.vision import VisionService
from app.services.recycling import RecyclingService

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For dev only, use specific origin in prod
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

vision_service = VisionService()
recycling_service = RecyclingService()

UPLOAD_DIR = "uploads"
if not os.path.exists(UPLOAD_DIR):
    os.makedirs(UPLOAD_DIR)

@app.get("/")
def read_root():
    return {"message": "Welcome to Recyclr API"}

@app.get("/health")
def read_health():
    return {"status": "ok"}

@app.get("/centers")
def get_centers(lat: float, lon: float, item_type: str):
    centers = recycling_service.search_centers(lat, lon, item_type)
    return centers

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
