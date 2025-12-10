# Testing Guide for FrameSense

## Test Cases for BTech Project Documentation

### 1. Installation Testing

#### Test Case 1.1: Virtual Environment Creation
- **Objective**: Verify virtual environment can be created
- **Steps**: Run `python -m venv venv`
- **Expected Result**: venv folder created successfully
- **Status**: ⬜ Pass / ⬜ Fail

#### Test Case 1.2: Dependencies Installation
- **Objective**: Verify all packages install correctly
- **Steps**: Run `pip install -r requirements.txt`
- **Expected Result**: All packages installed without errors
- **Status**: ⬜ Pass / ⬜ Fail

#### Test Case 1.3: YOLO Model Download
- **Objective**: Verify YOLOv8 model downloads automatically
- **Steps**: Start backend for first time
- **Expected Result**: yolov8n.pt file downloaded
- **Status**: ⬜ Pass / ⬜ Fail

---

### 2. Backend API Testing

#### Test Case 2.1: Server Startup
- **Objective**: Verify backend server starts successfully
- **Steps**: Run `python main.py` in backend folder
- **Expected Result**: Server runs on http://localhost:8000
- **Status**: ⬜ Pass / ⬜ Fail

#### Test Case 2.2: Root Endpoint
- **Objective**: Verify API root endpoint responds
- **Steps**: Navigate to http://localhost:8000
- **Expected Result**: JSON response with API info
- **Status**: ⬜ Pass / ⬜ Fail

#### Test Case 2.3: Video Upload - Valid File
- **Objective**: Verify valid video upload and processing
- **Steps**: Upload MP4 file via frontend
- **Expected Result**: Video processed successfully, detection results returned
- **Status**: ⬜ Pass / ⬜ Fail

#### Test Case 2.4: Video Upload - Invalid File
- **Objective**: Verify system rejects invalid file types
- **Steps**: Attempt to upload .txt or .jpg file
- **Expected Result**: Error message displayed
- **Status**: ⬜ Pass / ⬜ Fail

#### Test Case 2.5: Download Endpoint
- **Objective**: Verify processed video can be downloaded
- **Steps**: Click download button after processing
- **Expected Result**: Video file downloads successfully
- **Status**: ⬜ Pass / ⬜ Fail

---

### 3. Frontend Testing

#### Test Case 3.1: Page Load
- **Objective**: Verify frontend loads correctly
- **Steps**: Open http://localhost:3000
- **Expected Result**: FrameSense interface displays properly
- **Status**: ⬜ Pass / ⬜ Fail

#### Test Case 3.2: File Selection via Button
- **Objective**: Verify file selection dialog works
- **Steps**: Click "Browse Files" button
- **Expected Result**: File picker opens
- **Status**: ⬜ Pass / ⬜ Fail

#### Test Case 3.3: Drag and Drop
- **Objective**: Verify drag-and-drop functionality
- **Steps**: Drag video file onto upload box
- **Expected Result**: File selected, details displayed
- **Status**: ⬜ Pass / ⬜ Fail

#### Test Case 3.4: Upload Button
- **Objective**: Verify upload initiates processing
- **Steps**: Select file and click "Start Detection"
- **Expected Result**: Progress bar appears, processing begins
- **Status**: ⬜ Pass / ⬜ Fail

#### Test Case 3.5: Results Display
- **Objective**: Verify results display correctly
- **Steps**: Wait for processing to complete
- **Expected Result**: Video player, stats, and detection list shown
- **Status**: ⬜ Pass / ⬜ Fail

#### Test Case 3.6: Video Playback
- **Objective**: Verify processed video plays correctly
- **Steps**: Click play on result video
- **Expected Result**: Video plays with bounding boxes visible
- **Status**: ⬜ Pass / ⬜ Fail

#### Test Case 3.7: Reset Functionality
- **Objective**: Verify "Process Another Video" works
- **Steps**: Click "Process Another Video" after results
- **Expected Result**: Page resets to upload screen
- **Status**: ⬜ Pass / ⬜ Fail

---

### 4. Object Detection Testing

#### Test Case 4.1: Person Detection
- **Objective**: Verify YOLO detects persons
- **Steps**: Upload video with people
- **Expected Result**: "person" detected with confidence score
- **Status**: ⬜ Pass / ⬜ Fail

#### Test Case 4.2: Vehicle Detection
- **Objective**: Verify YOLO detects vehicles
- **Steps**: Upload video with cars/bikes
- **Expected Result**: "car", "bicycle", etc. detected
- **Status**: ⬜ Pass / ⬜ Fail

#### Test Case 4.3: Multi-Object Detection
- **Objective**: Verify multiple objects detected in single frame
- **Steps**: Upload video with multiple objects
- **Expected Result**: All visible objects detected
- **Status**: ⬜ Pass / ⬜ Fail

#### Test Case 4.4: No Objects Scenario
- **Objective**: Verify system handles videos with no detectable objects
- **Steps**: Upload video with blank frames
- **Expected Result**: "No objects detected" message shown
- **Status**: ⬜ Pass / ⬜ Fail

---

### 5. Performance Testing

#### Test Case 5.1: Small Video (< 10 seconds)
- **Objective**: Measure processing time for small video
- **Steps**: Upload 5-10 second video
- **Expected Result**: Processing completes in reasonable time
- **Actual Time**: ___ seconds
- **Status**: ⬜ Pass / ⬜ Fail

#### Test Case 5.2: Medium Video (30-60 seconds)
- **Objective**: Measure processing time for medium video
- **Steps**: Upload 30-60 second video
- **Expected Result**: Processing completes without timeout
- **Actual Time**: ___ seconds
- **Status**: ⬜ Pass / ⬜ Fail

#### Test Case 5.3: Different Resolutions
- **Objective**: Test processing with various video resolutions
- **Steps**: Upload videos at 480p, 720p, 1080p
- **Expected Result**: All resolutions processed successfully
- **Status**: ⬜ Pass / ⬜ Fail

---

### 6. Error Handling Testing

#### Test Case 6.1: Backend Not Running
- **Objective**: Verify frontend shows error when backend is offline
- **Steps**: Stop backend, try uploading
- **Expected Result**: "Cannot connect to backend API" error
- **Status**: ⬜ Pass / ⬜ Fail

#### Test Case 6.2: Corrupted Video File
- **Objective**: Verify system handles corrupted files
- **Steps**: Upload corrupted video file
- **Expected Result**: Error message displayed
- **Status**: ⬜ Pass / ⬜ Fail

#### Test Case 6.3: Large File Upload
- **Objective**: Test system with very large video
- **Steps**: Upload 100MB+ video
- **Expected Result**: Either processes successfully or shows size limit error
- **Status**: ⬜ Pass / ⬜ Fail

---

### 7. Cross-Browser Testing

#### Test Case 7.1: Chrome
- **Objective**: Verify works in Google Chrome
- **Expected Result**: Full functionality works
- **Status**: ⬜ Pass / ⬜ Fail

#### Test Case 7.2: Firefox
- **Objective**: Verify works in Mozilla Firefox
- **Expected Result**: Full functionality works
- **Status**: ⬜ Pass / ⬜ Fail

#### Test Case 7.3: Edge
- **Objective**: Verify works in Microsoft Edge
- **Expected Result**: Full functionality works
- **Status**: ⬜ Pass / ⬜ Fail

---

### 8. Responsive Design Testing

#### Test Case 8.1: Desktop View (1920x1080)
- **Objective**: Verify UI displays correctly on desktop
- **Expected Result**: All elements visible and properly aligned
- **Status**: ⬜ Pass / ⬜ Fail

#### Test Case 8.2: Tablet View (768x1024)
- **Objective**: Verify UI adapts to tablet screen
- **Expected Result**: Responsive layout adjusts properly
- **Status**: ⬜ Pass / ⬜ Fail

#### Test Case 8.3: Mobile View (375x667)
- **Objective**: Verify UI works on mobile screens
- **Expected Result**: Mobile-friendly layout displays
- **Status**: ⬜ Pass / ⬜ Fail

---

## Test Videos Recommendations

For comprehensive testing, use videos containing:

1. **People** - walking, standing, sitting
2. **Vehicles** - cars, bikes, trucks, buses
3. **Animals** - dogs, cats, horses
4. **Indoor objects** - chairs, tables, laptops, phones
5. **Outdoor scenes** - buildings, trees, traffic
6. **Mixed scenes** - multiple object types together

You can find free test videos at:
- Pexels: https://www.pexels.com/videos/
- Pixabay: https://pixabay.com/videos/
- Videvo: https://www.videvo.net/

---

## Performance Benchmarks

Record actual performance for your report:

| Video Length | Resolution | File Size | Processing Time | Objects Detected |
|--------------|------------|-----------|-----------------|------------------|
| 5 sec        | 720p       | 2 MB      | ___ sec         | ___              |
| 10 sec       | 720p       | 4 MB      | ___ sec         | ___              |
| 30 sec       | 720p       | 12 MB     | ___ sec         | ___              |
| 60 sec       | 1080p      | 50 MB     | ___ sec         | ___              |

---

## Testing Checklist for Project Report

- [ ] All test cases executed
- [ ] Pass/Fail status recorded
- [ ] Screenshots captured for each major feature
- [ ] Performance metrics documented
- [ ] Error scenarios tested
- [ ] Video samples saved
- [ ] Browser compatibility verified
- [ ] Responsive design validated

---

## Notes

Document any issues found during testing:

1. _______________________________________________
2. _______________________________________________
3. _______________________________________________

---

**Testing completed by:** _______________
**Date:** _______________
**Overall Status:** ⬜ Pass / ⬜ Fail with issues
