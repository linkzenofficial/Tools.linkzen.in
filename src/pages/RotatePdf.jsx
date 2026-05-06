import React, { useState, useRef } from 'react';
import { PDFDocument, degrees } from 'pdf-lib';
import { RotateCw, Upload, RefreshCw, Download, RotateCcw, AlertCircle } from 'lucide-react';
import { saveAs } from 'file-saver';

const RotatePdf = () => {
  const [file, setFile] = useState(null);
  const [rotation, setRotation] = useState(0);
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
        setRotation(0);
      };
      reader.readAsArrayBuffer(selectedFile);
    }
  };

  const handleRotate = (deg) => {
    setRotation(prev => (prev + deg) % 360);
  };

  const processRotation = async () => {
    if (!file) return;
    
    setIsProcessing(true);
    setError(null);
    try {
      const pdfDoc = await PDFDocument.load(file.dataUrl);
      const pages = pdfDoc.getPages();
      
      pages.forEach(page => {
        const currentRotation = page.getRotation().angle;
        page.setRotation(degrees(currentRotation + rotation));
      });

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      saveAs(blob, `rotated_${file.name}`);
    } catch (err) {
      console.error('Error rotating PDF:', err);
      setError(`Failed to rotate PDF: ${err.message}`);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="tool-container glass-panel" style={{ background: '#0f172a', border: '1px solid #10b981' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '1rem', borderRadius: '50%' }}>
            <RotateCw size={32} color="#10b981" />
          </div>
        </div>
        <h2 style={{ fontSize: '2rem', color: '#ffffff' }}>Rotate PDF</h2>
        <p style={{ color: '#94a3b8' }}>Rotate your PDFs the way you need them.</p>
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
          style={{ marginBottom: '2rem', padding: '2rem', borderColor: '#10b981' }}
        >
          <Upload className="dropzone-icon" color="#10b981" />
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
            borderColor: '#10b981'
          }}>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'center', 
              marginBottom: '2rem',
              transition: 'transform 0.3s ease',
              transform: `rotate(${rotation}deg)`
            }}>
               <div style={{ 
                 width: '100px', 
                 height: '140px', 
                 background: 'white', 
                 borderRadius: '8px', 
                 display: 'flex', 
                 alignItems: 'center', 
                 justifyContent: 'center',
                 border: '1px solid #ddd',
                 boxShadow: '0 4px 15px rgba(0,0,0,0.3)'
               }}>
                 <span style={{ color: '#ef4444', fontWeight: 'bold', fontSize: '1.5rem' }}>PDF</span>
               </div>
            </div>
            
            <h3 style={{ wordBreak: 'break-all', marginBottom: '1rem', color: '#ffffff' }}>{file.name}</h3>
            <p style={{ color: '#94a3b8', marginBottom: '1.5rem' }}>
              Current Rotation: {rotation}°
            </p>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '1.5rem' }}>
              <button 
                className="btn btn-secondary" 
                onClick={() => handleRotate(-90)}
                style={{ background: 'rgba(255,255,255,0.05)', color: 'white' }}
              >
                <RotateCcw size={20} />
                Left
              </button>
              <button 
                className="btn btn-secondary" 
                onClick={() => handleRotate(90)}
                style={{ background: 'rgba(255,255,255,0.05)', color: 'white' }}
              >
                <RotateCw size={20} />
                Right
              </button>
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button className="btn btn-secondary" onClick={() => { setFile(null); setRotation(0); }} style={{ background: 'rgba(255,255,255,0.05)', color: 'white' }}>
                Change File
              </button>
              <button 
                className="btn btn-primary" 
                onClick={processRotation} 
                disabled={isProcessing} 
                style={{ background: '#10b981', border: 'none' }}
              >
                {isProcessing ? <RefreshCw className="animate-spin" size={20} /> : <Download size={20} />}
                {isProcessing ? 'Saving...' : 'Apply & Save'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RotatePdf;
