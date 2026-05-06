import React, { useState, useRef } from 'react';
import { PDFDocument } from 'pdf-lib';
import { Crop, Upload, RefreshCw, Download, FileText, AlertCircle } from 'lucide-react';
import { saveAs } from 'file-saver';

const CropPdf = () => {
  const [file, setFile] = useState(null);
  const [margin, setMargin] = useState(50);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    setError(null);
    if (e.target.files.length > 0) {
      const selectedFile = e.target.files[0];
      if (selectedFile.type !== 'application/pdf') {
        setError("Please select a valid PDF file.");
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        setFile({
          dataUrl: event.target.result,
          name: selectedFile.name
        });
      };
      reader.readAsArrayBuffer(selectedFile);
    }
  };

  const cropPdf = async () => {
    if (!file) return;
    
    setIsProcessing(true);
    setError(null);
    try {
      const pdfDoc = await PDFDocument.load(file.dataUrl);
      const pages = pdfDoc.getPages();

      pages.forEach(page => {
        const { width, height } = page.getSize();
        // Adjust the crop box
        page.setCropBox(margin, margin, width - margin * 2, height - margin * 2);
      });

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      saveAs(blob, `cropped_${file.name}`);
    } catch (err) {
      console.error('Error cropping PDF:', err);
      setError(`Failed to crop PDF: ${err.message}`);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="tool-container glass-panel" style={{ background: '#0f172a', border: '1px solid #a855f7' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
          <div style={{ background: 'rgba(168, 85, 247, 0.2)', padding: '1rem', borderRadius: '50%' }}>
            <Crop size={32} color="#a855f7" />
          </div>
        </div>
        <h2 style={{ fontSize: '2rem', color: '#ffffff' }}>Crop PDF</h2>
        <p style={{ color: '#94a3b8' }}>Crop margins of PDF documents or select specific areas.</p>
      </div>

      {error && (
        <div style={{ 
          background: 'rgba(239, 68, 68, 0.1)', 
          border: '1px solid #ef4444', 
          color: '#ef4444', 
          padding: '1rem', 
          borderRadius: '8px', 
          marginBottom: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      {!file ? (
        <div 
          className="dropzone"
          onClick={() => fileInputRef.current.click()}
          style={{ marginBottom: '2rem', padding: '2rem', borderColor: '#a855f7' }}
        >
          <Upload className="dropzone-icon" color="#a855f7" />
          <h3 style={{ marginBottom: '0.5rem', color: '#ffffff' }}>Select PDF File</h3>
          <p style={{ margin: 0, color: '#94a3b8' }}>Click to choose a file</p>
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
            background: '#1e293b',
            borderColor: '#a855f7'
          }}>
            <FileText size={48} color="#a855f7" style={{ marginBottom: '1rem' }} />
            <h3 style={{ wordBreak: 'break-all', marginBottom: '1.5rem', color: '#ffffff' }}>{file.name}</h3>
            
            <div style={{ marginBottom: '1.5rem', textAlign: 'left' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: '#ffffff' }}>Margin (pt): {margin}</label>
              <input 
                type="range" 
                min="0" 
                max="200" 
                value={margin} 
                onChange={(e) => setMargin(parseInt(e.target.value))}
                style={{ width: '100%' }}
              />
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button className="btn btn-secondary" onClick={() => setFile(null)} style={{ background: 'rgba(255,255,255,0.05)', color: 'white' }}>
                Change File
              </button>
              <button 
                className="btn btn-primary" 
                onClick={cropPdf} 
                disabled={isProcessing} 
                style={{ background: '#a855f7', border: 'none' }}
              >
                {isProcessing ? <RefreshCw className="animate-spin" size={20} /> : <Crop size={20} />}
                {isProcessing ? 'Processing...' : 'Crop PDF'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CropPdf;
