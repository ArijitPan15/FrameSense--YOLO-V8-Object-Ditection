// API Configuration
const API_URL = 'http://localhost:8000';

// DOM Elements
const uploadBox = document.getElementById('uploadBox');
const browseBtn = document.getElementById('browseBtn');
const videoInput = document.getElementById('videoInput');
const selectedFile = document.getElementById('selectedFile');
const fileName = document.getElementById('fileName');
const fileSize = document.getElementById('fileSize');
const uploadBtn = document.getElementById('uploadBtn');
const progressSection = document.getElementById('progressSection');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const resultSection = document.getElementById('resultSection');
const errorSection = document.getElementById('errorSection');
const errorMessage = document.getElementById('errorMessage');
const resultVideo = document.getElementById('resultVideo');
const downloadBtn = document.getElementById('downloadBtn');
const resetBtn = document.getElementById('resetBtn');
const retryBtn = document.getElementById('retryBtn');

let selectedVideoFile = null;
let currentOutputFile = null;

// Event Listeners
browseBtn.addEventListener('click', () => videoInput.click());
uploadBox.addEventListener('click', () => videoInput.click());
videoInput.addEventListener('change', handleFileSelect);
uploadBtn.addEventListener('click', uploadAndProcess);
downloadBtn.addEventListener('click', downloadVideo);
resetBtn.addEventListener('click', resetPage);
retryBtn.addEventListener('click', resetPage);

// Drag and Drop
uploadBox.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadBox.classList.add('drag-over');
});

uploadBox.addEventListener('dragleave', () => {
    uploadBox.classList.remove('drag-over');
});

uploadBox.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadBox.classList.remove('drag-over');
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleFile(files[0]);
    }
});

// File Selection Handler
function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file) {
        handleFile(file);
    }
}

function handleFile(file) {
    // Validate file type
    const validTypes = ['video/mp4', 'video/avi', 'video/quicktime', 'video/x-matroska'];
    if (!validTypes.includes(file.type)) {
        showError('Invalid file type. Please upload MP4, AVI, MOV, or MKV files.');
        return;
    }

    selectedVideoFile = file;
    
    // Display file info
    fileName.textContent = file.name;
    fileSize.textContent = formatFileSize(file.size);
    
    // Show selected file section
    uploadBox.style.display = 'none';
    selectedFile.classList.remove('hidden');
}

// Upload and Process Video
async function uploadAndProcess() {
    if (!selectedVideoFile) {
        showError('Please select a video file first.');
        return;
    }

    // Hide sections
    selectedFile.classList.add('hidden');
    errorSection.classList.add('hidden');
    resultSection.classList.add('hidden');
    
    // Show progress
    progressSection.classList.remove('hidden');
    progressFill.style.width = '0%';
    progressText.textContent = 'Uploading video...';

    try {
        // Create FormData
        const formData = new FormData();
        formData.append('video', selectedVideoFile);

        // Simulate progress animation
        let progress = 0;
        const progressInterval = setInterval(() => {
            progress += 5;
            if (progress <= 90) {
                progressFill.style.width = progress + '%';
            }
        }, 200);

        // Upload video
        const response = await fetch(`${API_URL}/detect`, {
            method: 'POST',
            body: formData
        });

        clearInterval(progressInterval);

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.detail || 'Upload failed');
        }

        const data = await response.json();
        
        // Complete progress
        progressFill.style.width = '100%';
        progressText.textContent = 'Processing complete!';

        // Wait a moment before showing results
        setTimeout(() => {
            displayResults(data);
        }, 500);

    } catch (error) {
        console.error('Error:', error);
        progressSection.classList.add('hidden');
        showError(error.message || 'An error occurred during processing.');
    }
}

// Display Results
function displayResults(data) {
    progressSection.classList.add('hidden');
    resultSection.classList.remove('hidden');

    // Store output filename for download
    currentOutputFile = data.output_file;

    // Set video source
    resultVideo.src = `${API_URL}/download/${data.output_file}`;

    // Display video info
    document.getElementById('totalFrames').textContent = data.video_info.total_frames;
    document.getElementById('fps').textContent = data.video_info.fps;
    document.getElementById('resolution').textContent = data.video_info.resolution;
    document.getElementById('detectionCount').textContent = data.video_info.frames_with_detections;

    // Display detection summary
    const detectionList = document.getElementById('detectionList');
    detectionList.innerHTML = '';

    if (data.detection_summary && data.detection_summary.length > 0) {
        data.detection_summary.forEach(frame => {
            const detectionItem = document.createElement('div');
            detectionItem.className = 'detection-item';

            const frameTitle = document.createElement('h4');
            frameTitle.textContent = `Frame ${frame.frame}`;
            detectionItem.appendChild(frameTitle);

            frame.objects.forEach(obj => {
                const tag = document.createElement('span');
                tag.className = 'object-tag';
                tag.textContent = `${obj.class} (${Math.round(obj.confidence * 100)}%)`;
                detectionItem.appendChild(tag);
            });

            detectionList.appendChild(detectionItem);
        });
    } else {
        detectionList.innerHTML = '<p style="color: #666;">No objects detected in the video.</p>';
    }

    // Scroll to results
    resultSection.scrollIntoView({ behavior: 'smooth' });
}

// Download Video
function downloadVideo() {
    if (!currentOutputFile) {
        showError('No video available for download.');
        return;
    }

    const downloadUrl = `${API_URL}/download/${currentOutputFile}`;
    
    // Create temporary link and trigger download
    const a = document.createElement('a');
    a.href = downloadUrl;
    a.download = currentOutputFile;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

// Show Error
function showError(message) {
    errorMessage.textContent = message;
    errorSection.classList.remove('hidden');
    progressSection.classList.add('hidden');
    resultSection.classList.add('hidden');
}

// Reset Page
function resetPage() {
    // Reset variables
    selectedVideoFile = null;
    currentOutputFile = null;
    videoInput.value = '';

    // Reset UI
    uploadBox.style.display = 'block';
    selectedFile.classList.add('hidden');
    progressSection.classList.add('hidden');
    resultSection.classList.add('hidden');
    errorSection.classList.add('hidden');

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Utility: Format File Size
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

// Check API Connection on Load
window.addEventListener('load', async () => {
    try {
        const response = await fetch(`${API_URL}/`);
        if (response.ok) {
            console.log('✅ API connection successful');
        }
    } catch (error) {
        console.error('❌ Cannot connect to API. Make sure the backend is running on', API_URL);
        showError(`Cannot connect to backend API at ${API_URL}. Please start the backend server.`);
    }
});
