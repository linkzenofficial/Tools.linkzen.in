import React, { useState, useRef } from 'react';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import { Stamp, Upload, RefreshCw, Download, FileText, Type } from 'lucide-react';
import { saveAs } from 'file-saver';

const Watermark = () => {
  const [file, setFile] = useState(null);
  const [text, setText] = useState('CONFIDENTIAL');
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

  const addWatermark = async () => {
    if (!file || !text) return;
    
    setIsProcessing(true);
    try {
      const pdfDoc = await PDFDocument.load(file.dataUrl);
      const helveticaFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
      const pages = pdfDoc.getPages();
      
      pages.forEach(page => {
        const { width, height } = page.getSize();
        page.drawText(text, {
          x: width / 4,
          y: height / 2,
          size: 50,
          font: helveticaFont,
          color: rgb(0.5, 0.5, 0.5),
          rotate: { angle: 45, type: 'degrees' },
          opacity: 0.3,
        });
      });

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      saveAs(blob, `watermarked_${file.name}`);
    } catch (error) {
      console.error('Error watermarking PDF:', error);
      alert('Failed to add watermark. Make sure it is not encrypted.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="tool-container glass-panel" style={{ background: 'var(--card-bg)', border: '1px solid #d946ef' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
          <div style={{ background: 'rgba(217, 70, 239, 0.2)', padding: '1rem', borderRadius: '50%' }}>
            <Stamp size={32} color="#d946ef" />
          </div>
        </div>
        <h2 style={{ fontSize: '2rem' }}>Watermark PDF</h2>
        <p>Stamp an image or text over your PDF in seconds.</p>
      </div>

      {!file ? (
        <div 
          className="dropzone"
          onClick={() => fileInputRef.current.click()}
          style={{ marginBottom: '2rem', padding: '2rem', borderColor: '#d946ef' }}
        >
          <Upload className="dropzone-icon" color="#d946ef" />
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
            borderColor: '#d946ef'
          }}>
            <FileText size={48} color="#d946ef" style={{ marginBottom: '1rem' }} />
            <h3 style={{ wordBreak: 'break-all', marginBottom: '1.5rem' }}>{file.name}</h3>
            
            <div style={{ position: 'relative', width: '100%', marginBottom: '1.5rem' }}>
              <Type size={20} color="var(--text-secondary)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
              <input 
                type="text" 
                placeholder="Watermark text..." 
                value={text}
                onChange={(e) => setText(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem 0.75rem 3rem',
                  borderRadius: '8px',
                  border: '1px solid var(--glass-border)',
                  background: 'rgba(255, 255, 255, 0.05)',
                  color: 'var(--text-primary)',
                  fontSize: '1rem'
                }}
              />
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button className="btn btn-secondary" onClick={() => setFile(null)}>
                Change File
              </button>
              <button 
                className="btn btn-primary" 
                onClick={addWatermark} 
                disabled={isProcessing || !text} 
                style={{ background: '#d946ef' }}
              >
                {isProcessing ? <RefreshCw className="animate-spin" size={20} /> : <Download size={20} />}
                {isProcessing ? 'Watermarking...' : 'Add Watermark'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Watermark;
