/**
 * PDF Metadata Editor Logic
 * Handles: Reading and writing XMP/Info dictionary properties via pdf-lib
 */

document.addEventListener('DOMContentLoaded', () => {
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');
    const metaForm = document.getElementById('meta-form');
    const fnameDisp = document.getElementById('cur-filename');
    
    const titleIn = document.getElementById('title');
    const authorIn = document.getElementById('author');
    const subjectIn = document.getElementById('subject');
    const keywordIn = document.getElementById('keywords');
    const creatorIn = document.getElementById('creator');
    const producerIn = document.getElementById('producer');
    
    const btnSave = document.getElementById('btn-save');
    const loading = document.getElementById('loading');

    let currentFile = null;

    // Upload & Extract
    dropZone.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', async (e) => {
        const file = e.target.files[0];
        if (file && file.type === 'application/pdf') {
            currentFile = file;
            loading.style.display = 'flex';
            try {
                const pdf = await PDFLib.PDFDocument.load(await file.arrayBuffer(), { updateMetadata: false });
                
                // Pre-fill existing metadata
                titleIn.value = pdf.getTitle() || '';
                authorIn.value = pdf.getAuthor() || '';
                subjectIn.value = pdf.getSubject() || '';
                keywordIn.value = pdf.getKeywords() || '';
                creatorIn.value = pdf.getCreator() || '';
                producerIn.value = pdf.getProducer() || '';

                fnameDisp.textContent = file.name;
                metaForm.style.display = 'block';
                dropZone.style.display = 'none';
            } catch (err) {
                alert('Error loading PDF Metadata. File might be encrypted.');
            } finally {
                loading.style.display = 'none';
            }
        }
    });

    // SAVE
    btnSave.addEventListener('click', async () => {
        if (!currentFile) return;
        loading.style.display = 'flex';

        try {
            const { PDFDocument } = PDFLib;
            const sourceBytes = await currentFile.arrayBuffer();
            const pdfDoc = await PDFDocument.load(sourceBytes);
            
            // Set Metadata
            pdfDoc.setTitle(titleIn.value);
            pdfDoc.setAuthor(authorIn.value);
            pdfDoc.setSubject(subjectIn.value);
            pdfDoc.setKeywords(keywordIn.value.split(',').map(k => k.trim()));
            pdfDoc.setCreator(creatorIn.value);
            pdfDoc.setProducer(producerIn.value);

            const bytes = await pdfDoc.save();
            const blob = new Blob([bytes], { type: 'application/pdf' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `optimized_${currentFile.name}`;
            a.click();
            URL.revokeObjectURL(url);

        } catch (err) {
            console.error(err);
            alert(`Save failed: ${err.message}`);
        } finally {
            loading.style.display = 'none';
        }
    });
});
