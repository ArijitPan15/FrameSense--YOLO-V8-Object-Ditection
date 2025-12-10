# 🎥 FrameSense - Object Detection from Video

A complete BTech project that performs real-time object detection on video files using YOLOv8 (You Only Look Once) deep learning model.

## 📋 Project Overview

FrameSense is a web-based application that allows users to upload video files and detect objects in every frame. The system uses a pre-trained YOLOv8 model for accurate and fast object detection.

**Key Features:**
- Upload video files (MP4, AVI, MOV, MKV)
- Real-time object detection on every frame
- Download processed video with bounding boxes
- View detailed detection statistics
- Modern, responsive web interface

## 🏗️ Project Structure

```
FrameSense/
│
├── backend/
│   └── main.py              # FastAPI backend server
│
├── frontend/
│   ├── index.html           # Main HTML page
│   ├── style.css            # Stylesheet
│   └── script.js            # JavaScript logic
│
├── uploads/                 # Temporary storage for uploaded videos
├── outputs/                 # Storage for processed videos
│
├── requirements.txt         # Python dependencies
└── README.md               # Project documentation
```

## 🔧 Technology Stack

### Backend
- **Python 3.8+**
- **FastAPI** - Modern web framework for building APIs
- **Ultralytics YOLOv8** - State-of-the-art object detection model
- **OpenCV** - Computer vision library for video processing
- **Uvicorn** - ASGI server for FastAPI

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling with modern gradient design
- **JavaScript (ES6+)** - Client-side logic and API integration

## 📦 Installation & Setup

### Prerequisites
- Python 3.8 or higher
- pip (Python package manager)
- At least 2GB free disk space

### Step 1: Clone or Download the Project

If you have this folder, skip to Step 2.

### Step 2: Create Virtual Environment (Recommended)

Open terminal in the `FrameSense` directory and run:

**Windows (PowerShell):**
```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
```

**Windows (Command Prompt):**
```cmd
python -m venv venv
venv\Scripts\activate.bat
```

**Linux/Mac:**
```bash
python3 -m venv venv
source venv/bin/activate
```

### Step 3: Install Dependencies

```bash
pip install -r requirements.txt
```

This will install:
- FastAPI and Uvicorn (API server)
- Ultralytics (YOLOv8 model)
- OpenCV (video processing)
- Other required libraries

**Note:** First-time installation will also download the YOLOv8 model file (~6MB) automatically.

### Step 4: Verify Installation

Check if all packages are installed:
```bash
pip list
```

## 🚀 Running the Application

### Step 1: Start the Backend Server

Navigate to the backend folder and run:

```bash
cd backend
python main.py
```

You should see:
```
INFO:     Started server process
INFO:     Uvicorn running on http://0.0.0.0:8000
```

**Keep this terminal open!**

### Step 2: Open the Frontend

1. Open a new terminal
2. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```

3. Start a simple HTTP server:

   **Python 3:**
   ```bash
   python -m http.server 3000
   ```

   **OR use any other local server (Live Server in VSCode, etc.)**

4. Open your browser and go to:
   ```
   http://localhost:3000
   ```

## 💻 Usage Guide

### Uploading a Video

1. **Click "Browse Files"** or drag and drop a video file
2. Supported formats: MP4, AVI, MOV, MKV
3. Click **"Start Detection"** button
4. Wait for processing (time depends on video length)

### Viewing Results

After processing completes, you'll see:

- **Processed Video**: Video with bounding boxes around detected objects
- **Statistics**:
  - Total Frames
  - FPS (Frames Per Second)
  - Video Resolution
  - Frames with Detections
  
- **Detection Summary**: List of objects detected in each frame with confidence scores

### Downloading Results

Click the **"Download Video"** button to save the processed video to your computer.

### Processing Another Video

Click **"Process Another Video"** to upload a new file.

## 🎯 How It Works

1. **Upload**: User uploads video through the web interface
2. **Frame Extraction**: Backend extracts individual frames from the video
3. **Object Detection**: YOLOv8 model analyzes each frame and detects objects
4. **Annotation**: Bounding boxes and labels are drawn on each frame
5. **Video Reconstruction**: Annotated frames are combined back into a video
6. **Download**: User can view and download the processed video

## 🧠 About YOLOv8

YOLOv8 (You Only Look Once version 8) is a state-of-the-art real-time object detection model that can detect 80 different object classes including:

- Person, Car, Truck, Bus, Bicycle
- Animals (Dog, Cat, Horse, etc.)
- Common objects (Chair, Table, Laptop, etc.)
- And many more!

**Why YOLOv8?**
- Fast inference speed
- High accuracy
- Pre-trained on COCO dataset (80 classes)
- Easy to use with Ultralytics library

## 🔧 Configuration

### Change API Port

Edit `backend/main.py`, line 172:
```python
uvicorn.run(app, host="0.0.0.0", port=8000)  # Change port here
```

Also update `frontend/script.js`, line 2:
```javascript
const API_URL = 'http://localhost:8000';  // Update port here too
```

### Change Upload/Output Directories

Edit `backend/main.py`, lines 23-24:
```python
UPLOAD_DIR = Path("../uploads")  # Change upload directory
OUTPUT_DIR = Path("../outputs")  # Change output directory
```

## 🐛 Troubleshooting

### Issue: "Cannot connect to API"
**Solution**: Make sure the backend server is running on `http://localhost:8000`

### Issue: "ModuleNotFoundError"
**Solution**: Activate virtual environment and reinstall requirements:
```bash
pip install -r requirements.txt
```

### Issue: Video processing is slow
**Solution**: 
- YOLOv8n is the fastest model but you can use larger models for better accuracy
- Reduce video resolution before uploading
- Process shorter videos

### Issue: CORS errors in browser
**Solution**: Make sure both backend and frontend are running, and CORS middleware is configured in `main.py`

## 📊 Performance Tips

- Use shorter videos for faster processing
- YOLOv8n (nano) is fastest; use YOLOv8s/m/l/x for better accuracy but slower speed
- Close other applications to free up RAM and CPU
- For production, consider using GPU acceleration

## 📝 Project Report Notes

### For BTech Project Report, include:

1. **Abstract**: Brief overview of object detection and your implementation
2. **Introduction**: Problem statement, objectives, scope
3. **Literature Survey**: YOLO evolution, FastAPI, modern web technologies
4. **System Design**: Architecture diagram, flowchart, ER diagram (if applicable)
5. **Implementation**: Code explanation, algorithms used
6. **Results**: Screenshots, detection accuracy, performance metrics
7. **Testing**: Test cases, results, validation
8. **Conclusion**: Achievements, limitations, future scope

### Future Enhancements
- Real-time webcam detection
- Support for multiple video uploads
- Custom object training
- GPU acceleration support
- Cloud deployment
- User authentication
- Database for storing results

## 📄 License

This project is created for educational purposes (BTech Final Year Project).

## 👨‍💻 Author

**BTech Project - FrameSense**
Object Detection from Video using YOLOv8 and FastAPI

---

## 🙏 Acknowledgments

- Ultralytics team for YOLOv8
- FastAPI developers
- OpenCV community

---

**Need Help?** Check the troubleshooting section or review the code comments for detailed explanations.
