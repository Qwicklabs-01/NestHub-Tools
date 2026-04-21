/**
 * Video Thumbnail Extractor Logic
 * Handles: Video loading, frame scrubbing, and frame capture via Canvas
 */

document.addEventListener('DOMContentLoaded', () => {
    const videoInput = document.getElementById('video-input');
    const dropZone = document.getElementById('drop-zone');
    const uploadMsg = document.getElementById('upload-msg');
    const video = document.getElementById('main-video');
    
    const scrubberWrap = document.getElementById('scrubber-wrap');
    const scrubber = document.getElementById('video-scrubber');
    
    const btnCapture = document.getElementById('btn-capture');
    const noPreview = document.getElementById('no-preview');
    const thumbPreview = document.getElementById('thumbnail-preview');
    const btnDownload = document.getElementById('btn-download');

    let currentFile = null;

    // 1. Loader Logic
    dropZone.addEventListener('click', () => videoInput.click());
    
    videoInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) handleVideo(file);
    });

    const handleVideo = (file) => {
        currentFile = file;
        const url = URL.createObjectURL(file);
        
        video.src = url;
        video.style.display = 'block';
        uploadMsg.style.display = 'none';
        scrubberWrap.style.display = 'block';
        btnCapture.style.display = 'block';

        video.onloadedmetadata = () => {
            scrubber.max = video.duration;
            scrubber.value = 0;
        };
    };

    // 2. Scrubber Logic
    scrubber.addEventListener('input', (e) => {
        video.currentTime = e.target.value;
    });

    video.addEventListener('timeupdate', () => {
        scrubber.value = video.currentTime;
    });

    // 3. Capture Logic
    btnCapture.addEventListener('click', () => {
        if (!video.videoWidth) return;

        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        
        const ctx = canvas.getContext('2d');
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

        const dataUrl = canvas.toDataURL('image/png');
        
        // Update Preview
        thumbPreview.src = dataUrl;
        thumbPreview.style.display = 'block';
        noPreview.style.display = 'none';
        btnDownload.style.display = 'block';
    });

    // 4. Download
    btnDownload.addEventListener('click', () => {
        if (!thumbPreview.src) return;
        const a = document.createElement('a');
        a.href = thumbPreview.src;
        a.download = `video-frame-${Math.floor(video.currentTime)}.png`;
        a.click();
    });
});
