import React, { useState, useRef } from 'react';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import { Hash, Upload, RefreshCw, Download, FileText, AlertCircle } from 'lucide-react';
import { saveAs } from 'file-saver';

const PageNumbers = () => {
  const [file, setFile] = useState(null);
  const [position, setPosition] = useState('bottom-center');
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

  const addPageNumbers = async () => {
    if (!file) return;
    
    setIsProcessing(true);
    setError(null);
    try {
      const pdfDoc = await PDFDocument.load(file.dataUrl);
      const helveticaFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
      const pages = pdfDoc.getPages();
      const pageCount = pages.length;

      for (let i = 0; i < pageCount; i++) {
        const page = pages[i];
        const { width, height } = page.getSize();
        const text = `Page ${i + 1} of ${pageCount}`;
        const fontSize = 10;
        const textWidth = helveticaFont.widthOfTextAtSize(text, fontSize);
        
        let x, y;
        if (position === 'bottom-center') {
          x = (width - textWidth) / 2;
          y = 20;
        } else if (position === 'bottom-right') {
          x = width - textWidth - 30;
          y = 20;
        } else if (position === 'top-center') {
          x = (width - textWidth) / 2;
          y = height - 30;
        }

        page.drawText(text, {
          x,
          y,
          size: fontSize,
          font: helveticaFont,
          color: rgb(0.3, 0.3, 0.3),
        });
      }

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      saveAs(blob, `numbered_${file.name}`);
    } catch (err) {
      console.error('Error adding page numbers:', err);
      setError(`Failed to add page numbers: ${err.message}`);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="tool-container glass-panel" style={{ background: '#0f172a', border: '1px solid #d946ef' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
          <div style={{ background: 'rgba(217, 70, 239, 0.2)', padding: '1rem', borderRadius: '50%' }}>
            <Hash size={32} color="#d946ef" />
          </div>
        </div>
        <h2 style={{ fontSize: '2rem', color: '#ffffff' }}>Add Page Numbers</h2>
        <p style={{ color: '#94a3b8' }}>Easily add page numbers into PDFs. Choose your positions.</p>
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
          style={{ marginBottom: '2rem', padding: '2rem', borderColor: '#d946ef' }}
        >
          <Upload className="dropzone-icon" color="#d946ef" />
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
            borderColor: '#d946ef'
          }}>
            <FileText size={48} color="#d946ef" style={{ marginBottom: '1rem' }} />
            <h3 style={{ wordBreak: 'break-all', marginBottom: '1.5rem', color: '#ffffff' }}>{file.name}</h3>
            
            <div style={{ marginBottom: '1.5rem', textAlign: 'left' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: '#ffffff' }}>Position:</label>
              <select 
                value={position} 
                onChange={(e) => setPosition(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  borderRadius: '8px',
                  background: '#0f172a',
                  color: 'white',
                  border: '1px solid rgba(255,255,255,0.1)'
                }}
              >
                <option value="bottom-center">Bottom Center</option>
                <option value="bottom-right">Bottom Right</option>
                <option value="top-center">Top Center</option>
              </select>
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button className="btn btn-secondary" onClick={() => setFile(null)} style={{ background: 'rgba(255,255,255,0.05)', color: 'white' }}>
                Change File
              </button>
              <button 
                className="btn btn-primary" 
                onClick={addPageNumbers} 
                disabled={isProcessing} 
                style={{ background: '#d946ef', border: 'none' }}
              >
                {isProcessing ? <RefreshCw className="animate-spin" size={20} /> : <Hash size={20} />}
                {isProcessing ? 'Processing...' : 'Add Numbers'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PageNumbers;
