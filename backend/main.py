from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
import cv2
from ultralytics import YOLO
import os
import shutil
from pathlib import Path
import uuid

app = FastAPI(title="FrameSense - Object Detection API")

# CORS middleware to allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Directories
UPLOAD_DIR = Path("../uploads")
OUTPUT_DIR = Path("../outputs")
UPLOAD_DIR.mkdir(exist_ok=True)
OUTPUT_DIR.mkdir(exist_ok=True)

# Load YOLO model (using YOLOv8n - nano version, fastest and easiest)
model = YOLO("yolov8n.pt")

@app.get("/")
def root():
    return {
        "message": "FrameSense API - Object Detection from Video",
        "version": "1.0",
        "endpoints": {
            "/detect": "POST - Upload video for object detection",
            "/download/{filename}": "GET - Download processed video"
        }
    }

@app.post("/detect")
async def detect_objects(video: UploadFile = File(...)):
    """
    Upload a video file and get object detection results
    """
    # Validate file type
    if not video.filename.endswith(('.mp4', '.avi', '.mov', '.mkv')):
        raise HTTPException(status_code=400, detail="Invalid video format. Supported: mp4, avi, mov, mkv")
    
    # Generate unique filename
    unique_id = str(uuid.uuid4())[:8]
    input_filename = f"{unique_id}_{video.filename}"
    output_filename = f"{unique_id}_detected.mp4"
    
    input_path = UPLOAD_DIR / input_filename
    output_path = OUTPUT_DIR / output_filename
    
    try:
        # Save uploaded video
        with open(input_path, "wb") as buffer:
            shutil.copyfileobj(video.file, buffer)
        
        # Open video
        cap = cv2.VideoCapture(str(input_path))
        
        # Get video properties
        fps = int(cap.get(cv2.CAP_PROP_FPS))
        width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
        height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
        total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
        
        # Video writer
        fourcc = cv2.VideoWriter_fourcc(*'mp4v')
        out = cv2.VideoWriter(str(output_path), fourcc, fps, (width, height))
        
        frame_count = 0
        detection_summary = []
        
        # Process each frame
        while cap.isOpened():
            ret, frame = cap.read()
            if not ret:
                break
            
            # Run YOLO detection on frame
            results = model(frame, verbose=False)
            
            # Get annotated frame with bounding boxes
            annotated_frame = results[0].plot()
            
            # Write frame to output video
            out.write(annotated_frame)
            
            # Collect detection info for this frame
            detections = results[0].boxes
            if len(detections) > 0:
                frame_info = {
                    "frame": frame_count,
                    "objects": []
                }
                for box in detections:
                    cls = int(box.cls[0])
                    conf = float(box.conf[0])
                    frame_info["objects"].append({
                        "class": model.names[cls],
                        "confidence": round(conf, 2)
                    })
                detection_summary.append(frame_info)
            
            frame_count += 1
        
        # Release resources
        cap.release()
        out.release()
        
        # Clean up input file
        os.remove(input_path)
        
        return {
            "status": "success",
            "message": "Object detection completed",
            "output_file": output_filename,
            "download_url": f"/download/{output_filename}",
            "video_info": {
                "total_frames": total_frames,
                "fps": fps,
                "resolution": f"{width}x{height}",
                "frames_with_detections": len(detection_summary)
            },
            "detection_summary": detection_summary[:50]  # Return first 50 frames with detections
        }
    
    except Exception as e:
        # Clean up on error
        if input_path.exists():
            os.remove(input_path)
        if output_path.exists():
            os.remove(output_path)
        raise HTTPException(status_code=500, detail=f"Processing error: {str(e)}")

@app.get("/download/{filename}")
def download_video(filename: str):
    """
    Download the processed video
    """
    file_path = OUTPUT_DIR / filename
    
    if not file_path.exists():
        raise HTTPException(status_code=404, detail="File not found")
    
    return FileResponse(
        path=file_path,
        media_type="video/mp4",
        filename=filename
    )

@app.delete("/cleanup/{filename}")
def cleanup_file(filename: str):
    """
    Delete processed video after download (optional)
    """
    file_path = OUTPUT_DIR / filename
    
    if file_path.exists():
        os.remove(file_path)
        return {"status": "success", "message": "File deleted"}
    
    raise HTTPException(status_code=404, detail="File not found")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
