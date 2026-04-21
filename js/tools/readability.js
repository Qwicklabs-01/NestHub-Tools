/**
 * Readability Analyzer Logic
 * Handles: Flesch-Kincaid scoring and linguistic metrics
 */

document.addEventListener('DOMContentLoaded', () => {
    const textInput = document.getElementById('text-input');
    const resGrade = document.getElementById('res-grade');
    const resEase = document.getElementById('res-ease');
    const gradeDesc = document.getElementById('grade-desc');
    const easeDesc = document.getElementById('ease-desc');
    const easeFill = document.getElementById('ease-fill');

    const statWords = document.getElementById('stat-words');
    const statSents = document.getElementById('stat-sents');
    const statAvg = document.getElementById('stat-avg');

    // 1. Math Functions
    const countSyllables = (word) => {
        word = word.toLowerCase().replace(/[^a-z]/g, '');
        if (word.length <= 3) return 1;
        word = word.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '');
        word = word.replace(/^y/, '');
        const syllables = word.match(/[aeiouy]{1,2}/g);
        return syllables ? syllables.length : 1;
    };

    const analyze = () => {
        const text = textInput.value.trim();
        if (!text) return resetUI();

        const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
        const words = text.split(/\s+/).filter(w => w.trim().length > 0);
        
        let syllableCount = 0;
        words.forEach(w => { syllableCount += countSyllables(w); });

        const totalWords = words.length;
        const totalSents = sentences.length || 1;
        const totalSylls = syllableCount;

        // Flesch-Kincaid Formulas
        const ease = 206.835 - 1.015 * (totalWords / totalSents) - 84.6 * (totalSylls / totalWords);
        const grade = 0.39 * (totalWords / totalSents) + 11.8 * (totalSylls / totalWords) - 15.59;

        // 2. Update UI
        resGrade.textContent = Math.max(0, grade).toFixed(1);
        resEase.textContent = Math.round(Math.min(100, Math.max(0, ease)));
        
        statWords.textContent = totalWords;
        statSents.textContent = totalSents;
        statAvg.textContent = (totalWords / totalSents).toFixed(1);

        // Visuals
        easeFill.style.width = Math.min(100, Math.max(0, ease)) + '%';
        updateDescriptions(grade, ease);
    };

    const updateDescriptions = (grade, ease) => {
        // Grade
        if (grade < 6) gradeDesc.textContent = "Easy (Common language)";
        else if (grade < 10) gradeDesc.textContent = "Moderate (Engaging)";
        else if (grade < 14) gradeDesc.textContent = "Difficult (Academic)";
        else gradeDesc.textContent = "Very Difficult (Specialist)";

        // Ease
        if (ease > 90) { easeDesc.textContent = "Very Easy"; resEase.style.color = "#2ecc71"; }
        else if (ease > 60) { easeDesc.textContent = "Standard / Fair"; resEase.style.color = "#3498db"; }
        else if (ease > 30) { easeDesc.textContent = "Difficult"; resEase.style.color = "#f39c12"; }
        else { easeDesc.textContent = "Very Confusing"; resEase.style.color = "#e74c3c"; }
    };

    const resetUI = () => {
        resGrade.textContent = "0.0";
        resEase.textContent = "0";
        gradeDesc.textContent = "Waiting for input...";
        easeDesc.textContent = "Analysis pending";
        easeFill.style.width = '0%';
        statWords.textContent = "0";
        statSents.textContent = "0";
        statAvg.textContent = "0.0";
    };

    // 3. Listeners
    textInput.addEventListener('input', analyze);

    // Initial check
    if(textInput.value) analyze();
});
