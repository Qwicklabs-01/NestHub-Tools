/**
 * Screen Recorder Tool - Core Logic
 * Utilizes the MediaRecorder API and getDisplayMedia for browser-based capture
 */

document.addEventListener('DOMContentLoaded', () => {
    const startBtn = document.getElementById('start-btn');
    const stopBtn = document.getElementById('stop-btn');
    const downloadBtn = document.getElementById('download-btn');
    const preview = document.getElementById('preview');
    const statusText = document.getElementById('status-text');
    const recDot = document.getElementById('rec-dot');

    let mediaRecorder;
    let recordedChunks = [];
    let stream;

    async function startRecording() {
        try {
            // Request display media (screen/window/tab)
            stream = await navigator.mediaDevices.getDisplayMedia({
                video: { cursor: "always" },
                audio: true
            });

            preview.srcObject = stream;
            recordedChunks = [];

            // Set up MediaRecorder
            mediaRecorder = new MediaRecorder(stream, {
                mimeType: 'video/webm; codecs=vp9'
            });

            mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    recordedChunks.push(event.data);
                }
            };

            mediaRecorder.onstop = () => {
                statusText.textContent = 'Recording Saved';
                statusText.style.background = 'hsla(160, 80%, 60%, 0.1)';
                statusText.style.color = '#10b981';
                
                downloadBtn.style.display = 'flex';
                stopBtn.style.display = 'none';
                startBtn.style.display = 'flex';
                recDot.style.display = 'none';

                // Stop all tracks in the stream
                stream.getTracks().forEach(track => track.stop());
            };

            mediaRecorder.start();

            // UI Update
            statusText.textContent = 'Recording...';
            statusText.style.background = 'hsla(350, 80%, 60%, 0.1)';
            statusText.style.color = '#ef4444';
            
            startBtn.style.display = 'none';
            stopBtn.style.display = 'flex';
            downloadBtn.style.display = 'none';
            recDot.style.display = 'block';

            // Handle browser's "Stop Sharing" button
            stream.getVideoTracks()[0].onended = () => {
                if (mediaRecorder.state !== 'inactive') {
                    mediaRecorder.stop();
                }
            };

        } catch (err) {
            console.error("Error: " + err);
            statusText.textContent = 'Permission Denied';
            statusText.style.background = 'hsla(0, 80%, 60%, 0.1)';
            statusText.style.color = '#ef4444';
        }
    }

    function stopRecording() {
        mediaRecorder.stop();
    }

    function downloadRecording() {
        if (recordedChunks.length === 0) return;

        const blob = new Blob(recordedChunks, {
            type: 'video/webm'
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        document.body.appendChild(a);
        a.style = 'display: none';
        a.href = url;
        a.download = `nesthub-recording-${Date.now()}.webm`;
        a.click();
        window.URL.revokeObjectURL(url);
    }

    if (startBtn) startBtn.addEventListener('click', startRecording);
    if (stopBtn) stopBtn.addEventListener('click', stopRecording);
    if (downloadBtn) downloadBtn.addEventListener('click', downloadRecording);
});
