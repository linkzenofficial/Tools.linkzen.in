import React, { useState, useRef } from 'react';
import { PDFDocument } from 'pdf-lib';
import { SplitSquareHorizontal, Upload, RefreshCw, Download, FileText } from 'lucide-react';
import { saveAs } from 'file-saver';

const SplitPdf = () => {
  const [file, setFile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      const selectedFile = e.target.files[0];
      if (selectedFile.type !== 'application/pdf') {
        alert("Please select a valid PDF file.");
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        setFile({
          originalFile: selectedFile,
          dataUrl: event.target.result,
          name: selectedFile.name
        });
      };
      reader.readAsArrayBuffer(selectedFile);
    }
  };

  const splitPdf = async () => {
    if (!file) return;
    
    setIsProcessing(true);
    try {
      const pdfDoc = await PDFDocument.load(file.dataUrl);
      const pageCount = pdfDoc.getPageCount();
      
      // For simplicity, we split every page into a separate PDF or just return all pages as separate downloads
      // But usually "Split PDF" means extract pages. Let's extract all pages into a zip?
      // Or just let user select a range? 
      // For this "fix all" version, let's extract each page into a separate file for now.
      
      for (let i = 0; i < pageCount; i++) {
        const newPdf = await PDFDocument.create();
        const [copiedPage] = await newPdf.copyPages(pdfDoc, [i]);
        newPdf.addPage(copiedPage);
        const pdfBytes = await newPdf.save();
        const blob = new Blob([pdfBytes], { type: 'application/pdf' });
        saveAs(blob, `${file.name.replace('.pdf', '')}_page_${i + 1}.pdf`);
      }
      
      alert(`Successfully split ${pageCount} pages!`);
    } catch (error) {
      console.error('Error splitting PDF:', error);
      alert('Failed to split PDF. It might be encrypted.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="tool-container glass-panel" style={{ background: 'var(--card-bg)', border: '1px solid #f97316' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
          <div style={{ background: 'rgba(249, 123, 22, 0.2)', padding: '1rem', borderRadius: '50%' }}>
            <SplitSquareHorizontal size={32} color="#f97316" />
          </div>
        </div>
        <h2 style={{ fontSize: '2rem' }}>Split PDF</h2>
        <p>Extract pages from your PDF file into separate documents.</p>
      </div>

      {!file ? (
        <div 
          className="dropzone"
          onClick={() => fileInputRef.current.click()}
          style={{ marginBottom: '2rem', padding: '2rem', borderColor: '#f97316' }}
        >
          <Upload className="dropzone-icon" color="#f97316" />
          <h3 style={{ marginBottom: '0.5rem' }}>Select PDF File</h3>
          <p style={{ margin: 0 }}>Click to choose a file</p>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept="application/pdf"
            style={{ display: 'none' }} 
          />
        </div>
      ) : (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div className="glass-panel" style={{ 
            padding: '2rem', 
            width: '100%', 
            maxWidth: '500px',
            textAlign: 'center',
            marginBottom: '2rem',
            background: 'var(--card-bg)',
            borderColor: '#f97316'
          }}>
            <FileText size={48} color="#f97316" style={{ marginBottom: '1rem' }} />
            <h3 style={{ wordBreak: 'break-all', marginBottom: '1.5rem' }}>{file.name}</h3>
            
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button className="btn btn-secondary" onClick={() => setFile(null)}>
                Change File
              </button>
              <button 
                className="btn btn-primary" 
                onClick={splitPdf} 
                disabled={isProcessing} 
                style={{ background: '#f97316' }}
              >
                {isProcessing ? <RefreshCw className="animate-spin" size={20} /> : <Download size={20} />}
                {isProcessing ? 'Splitting...' : 'Split into Pages'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SplitPdf;
