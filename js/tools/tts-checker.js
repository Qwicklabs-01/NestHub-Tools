/**
 * Text to Speech Checker Logic
 * Handles: Web Speech API synthesis and word-level highlighting
 */

document.addEventListener('DOMContentLoaded', () => {
    const ttsInput = document.getElementById('tts-input');
    const voiceSelect = document.getElementById('voice-select');
    const rateSlider = document.getElementById('rate-slider');
    const pitchSlider = document.getElementById('pitch-slider');
    const btnPlay = document.getElementById('btn-play');
    const btnStop = document.getElementById('btn-stop');
    const highlightBox = document.getElementById('highlight-box');

    let synth = window.speechSynthesis;
    let utterance = null;
    let voices = [];
    let isPlaying = false;

    // 1. Voice Initialization
    const loadVoices = () => {
        voices = synth.getVoices();
        voiceSelect.innerHTML = voices
            .map((v, i) => `<option value="${i}">${v.name} (${v.lang})</option>`)
            .join('');
    };

    if (synth.onvoiceschanged !== undefined) {
        synth.onvoiceschanged = loadVoices;
    }
    loadVoices();

    // 2. Playback Control
    const play = () => {
        const text = ttsInput.value.trim();
        if (!text) return;

        if (synth.paused && utterance) {
            synth.resume();
            btnPlay.innerHTML = '<i class="fas fa-pause"></i>';
            isPlaying = true;
            return;
        }

        if (synth.speaking) {
            synth.pause();
            btnPlay.innerHTML = '<i class="fas fa-play"></i>';
            isPlaying = false;
            return;
        }

        // Prepare Highlighter
        prepareHighlightArea(text);

        utterance = new SpeechSynthesisUtterance(text);
        utterance.voice = voices[voiceSelect.value];
        utterance.rate = parseFloat(rateSlider.value);
        utterance.pitch = parseFloat(pitchSlider.value);

        utterance.onboundary = (e) => {
            if (e.name === 'word') {
                highlightWord(e.charIndex, e.charLength);
            }
        };

        utterance.onend = () => {
            stop();
        };

        synth.speak(utterance);
        btnPlay.innerHTML = '<i class="fas fa-pause"></i>';
        isPlaying = true;
    };

    const stop = () => {
        synth.cancel();
        btnPlay.innerHTML = '<i class="fas fa-play"></i>';
        isPlaying = false;
        // Remove all highlights
        const spans = highlightBox.querySelectorAll('span');
        spans.forEach(s => s.classList.remove('tts-active-word'));
    };

    // 3. Highlighting Logic
    const prepareHighlightArea = (text) => {
        // Wrap every word in a span so we can target it by index
        // We'll use a simplified regex split
        const words = text.split(/(\s+)/);
        highlightBox.innerHTML = words.map((w, i) => `<span data-index="${getIndexSum(words, i)}">${w}</span>`).join('');
    };

    const getIndexSum = (arr, index) => {
        return arr.slice(0, index).join('').length;
    };

    const highlightWord = (charIndex, charLength) => {
        const spans = highlightBox.querySelectorAll('span');
        spans.forEach(span => {
            const spanIdx = parseInt(span.dataset.index);
            if (spanIdx === charIndex) {
                span.classList.add('tts-active-word');
                span.scrollIntoView({ behavior: 'smooth', block: 'center' });
            } else {
                span.classList.remove('tts-active-word');
            }
        });
    };

    // 4. Listeners
    btnPlay.addEventListener('click', play);
    btnStop.addEventListener('click', stop);
});
