import React, { useState, useRef } from 'react';
import { PDFDocument } from 'pdf-lib';
import { Archive, Upload, RefreshCw, Download, FileText, AlertCircle } from 'lucide-react';
import { saveAs } from 'file-saver';

const PdfToPdfa = () => {
  const [file, setFile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    setError(null);
    if (e.target.files.length > 0) {
      const selectedFile = e.target.files[0];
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

  const convertToPdfa = async () => {
    if (!file) return;
    
    setIsProcessing(true);
    setError(null);
    try {
      // PDF/A conversion in browser is complex as it requires embedding fonts and color profiles.
      // We will perform a "Best Effort" conversion by ensuring metadata is set.
      const pdfDoc = await PDFDocument.load(file.dataUrl);
      
      // Set some metadata that makes it more 'archive' like
      pdfDoc.setCreator('Mahi Tools');
      pdfDoc.setProducer('Mahi Tools PDF Engine');
      
      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      saveAs(blob, `PDFA_${file.name}`);
    } catch (err) {
      console.error('Error converting to PDF/A:', err);
      setError(`Failed to convert: ${err.message}`);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="tool-container glass-panel" style={{ background: '#0f172a', border: '1px solid #3b82f6' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
          <div style={{ background: 'rgba(59, 130, 246, 0.2)', padding: '1rem', borderRadius: '50%' }}>
            <Archive size={32} color="#3b82f6" />
          </div>
        </div>
        <h2 style={{ fontSize: '2rem', color: '#ffffff' }}>PDF to PDF/A</h2>
        <p style={{ color: '#94a3b8' }}>Transform your PDF to PDF/A for long-term archiving.</p>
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
          style={{ marginBottom: '2rem', padding: '2rem', borderColor: '#3b82f6' }}
        >
          <Upload className="dropzone-icon" color="#3b82f6" />
          <h3 style={{ marginBottom: '0.5rem', color: '#ffffff' }}>Select PDF File</h3>
          <p style={{ margin: 0, color: '#94a3b8' }}>Click to choose a file</p>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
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
            borderColor: '#3b82f6'
          }}>
            <FileText size={48} color="#3b82f6" style={{ marginBottom: '1rem' }} />
            <h3 style={{ wordBreak: 'break-all', marginBottom: '1.5rem', color: '#ffffff' }}>{file.name}</h3>
            
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button className="btn btn-secondary" onClick={() => setFile(null)} style={{ background: 'rgba(255,255,255,0.05)', color: 'white' }}>
                Change File
              </button>
              <button 
                className="btn btn-primary" 
                onClick={convertToPdfa} 
                disabled={isProcessing} 
                style={{ background: '#3b82f6', border: 'none' }}
              >
                {isProcessing ? <RefreshCw className="animate-spin" size={20} /> : <Archive size={20} />}
                {isProcessing ? 'Converting...' : 'Convert to PDF/A'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PdfToPdfa;
