import React, { useState, useRef } from 'react';
import { PDFDocument } from 'pdf-lib';
import { Minimize, Upload, RefreshCw, Download, FileText, AlertCircle } from 'lucide-react';
import { saveAs } from 'file-saver';

const CompressPdf = () => {
  const [file, setFile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    setError(null);
    setResult(null);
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
          name: selectedFile.name,
          size: selectedFile.size
        });
      };
      reader.readAsArrayBuffer(selectedFile);
    }
  };

  const compressPdf = async () => {
    if (!file) return;
    
    setIsProcessing(true);
    setError(null);
    try {
      // Basic optimization by re-saving with pdf-lib
      const pdfDoc = await PDFDocument.load(file.dataUrl);
      const pdfBytes = await pdfDoc.save({ 
        useObjectStreams: true,
        addDefaultPage: false
      });
      
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      const newSize = blob.size;
      
      setResult({
        blob,
        oldSize: file.size,
        newSize: newSize,
        saving: Math.max(0, ((file.size - newSize) / file.size) * 100).toFixed(1)
      });
      
      saveAs(blob, `compressed_${file.name}`);
    } catch (err) {
      console.error('Error compressing PDF:', err);
      setError(`Failed to optimize PDF: ${err.message}`);
    } finally {
      setIsProcessing(false);
    }
  };

  const formatSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="tool-container glass-panel" style={{ background: '#0f172a', border: '1px solid #22c55e' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
          <div style={{ background: 'rgba(34, 197, 94, 0.2)', padding: '1rem', borderRadius: '50%' }}>
            <Minimize size={32} color="#22c55e" />
          </div>
        </div>
        <h2 style={{ fontSize: '2rem', color: '#ffffff' }}>Compress PDF</h2>
        <p style={{ color: '#94a3b8' }}>Optimize and reduce your PDF file size while maintaining quality.</p>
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
          style={{ marginBottom: '2rem', padding: '2rem', borderColor: '#22c55e' }}
        >
          <Upload className="dropzone-icon" color="#22c55e" />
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
            borderColor: '#22c55e'
          }}>
            <FileText size={48} color="#22c55e" style={{ marginBottom: '1rem' }} />
            <h3 style={{ wordBreak: 'break-all', marginBottom: '1rem', color: '#ffffff' }}>{file.name}</h3>
            <p style={{ color: '#94a3b8', marginBottom: '1.5rem' }}>Original Size: {formatSize(file.size)}</p>
            
            {result && (
              <div style={{ 
                background: 'rgba(34, 197, 94, 0.1)', 
                border: '1px solid #22c55e', 
                padding: '1rem', 
                borderRadius: '8px', 
                marginBottom: '1.5rem',
                color: '#22c55e'
              }}>
                <p style={{ margin: 0, fontWeight: 'bold' }}>Success! Compressed to {formatSize(result.newSize)}</p>
                <p style={{ margin: 0, fontSize: '0.9rem' }}>You saved {result.saving}% of space.</p>
              </div>
            )}

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button className="btn btn-secondary" onClick={() => setFile(null)} style={{ background: 'rgba(255,255,255,0.05)', color: 'white' }}>
                Change File
              </button>
              <button 
                className="btn btn-primary" 
                onClick={compressPdf} 
                disabled={isProcessing} 
                style={{ background: '#22c55e', border: 'none' }}
              >
                {isProcessing ? <RefreshCw className="animate-spin" size={20} /> : <Minimize size={20} />}
                {isProcessing ? 'Optimizing...' : 'Compress PDF'}
              </button>
            </div>
          </div>
        </div>
      )}
      
      <p style={{ textAlign: 'center', color: '#94a3b8', fontSize: '0.85rem', marginTop: '1rem' }}>
        Note: Browser-side compression focuses on structural optimization. For extreme compression, server-side processing is recommended.
      </p>
    </div>
  );
};

export default CompressPdf;
