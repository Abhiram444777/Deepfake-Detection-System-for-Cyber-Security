import os
import shutil
import uuid
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from model.detector import DeepfakeDetector

app = FastAPI(title="Deepfake Detection API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify the frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize detector
detector = DeepfakeDetector()

UPLOAD_DIR = "uploads"
if not os.path.exists(UPLOAD_DIR):
    os.makedirs(UPLOAD_DIR)

class DetectionResult(BaseModel):
    id: str
    filename: str
    label: str
    confidence: float
    visual_consistency: float = None
    audio_integrity: float = None
    message: str

@app.get("/")
async def root():
    return {"message": "Deepfake Detection API is running"}

@app.post("/detect", response_model=DetectionResult)
async def detect_deepfake(file: UploadFile = File(...)):
    # Validate file type
    allowed_extensions = ["jpg", "jpeg", "png", "mp4", "avi", "mov", "wav", "mp3"]
    ext = file.filename.split(".")[-1].lower()
    if ext not in allowed_extensions:
        raise HTTPException(status_code=400, detail="Unsupported file format")

    # Save file temporarily
    file_id = str(uuid.uuid4())
    temp_filename = f"{file_id}_{file.filename}"
    file_path = os.path.join(UPLOAD_DIR, temp_filename)
    
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    try:
        # Perform detection
        result = detector.analyze(file_path)
        
        return DetectionResult(
            id=file_id,
            filename=file.filename,
            label=result["label"],
            confidence=result["confidence"],
            visual_consistency=result.get("visual_consistency"),
            audio_integrity=result.get("audio_integrity"),
            message=result["message"]
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Detection failed: {str(e)}")
    finally:
        # Clean up (optional: keep logs but delete large video files)
        # os.remove(file_path) 
        pass

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
