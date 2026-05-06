import React, { useState, useRef } from 'react';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import { Edit, Upload, RefreshCw, Download, FileText, AlertCircle, Type } from 'lucide-react';
import { saveAs } from 'file-saver';

const EditPdf = () => {
  const [file, setFile] = useState(null);
  const [textToAdd, setTextToAdd] = useState('');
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

  const addTextToPdf = async () => {
    if (!file || !textToAdd) return;
    
    setIsProcessing(true);
    setError(null);
    try {
      const pdfDoc = await PDFDocument.load(file.dataUrl);
      const helveticaFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
      const pages = pdfDoc.getPages();
      const firstPage = pages[0];
      const { height } = firstPage.getSize();

      // Add text to the top of the first page
      firstPage.drawText(textToAdd, {
        x: 50,
        y: height - 50,
        size: 20,
        font: helveticaFont,
        color: rgb(0, 0, 0),
      });

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      saveAs(blob, `edited_${file.name}`);
    } catch (err) {
      console.error('Error editing PDF:', err);
      setError(`Failed to edit: ${err.message}`);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="tool-container glass-panel" style={{ background: '#0f172a', border: '1px solid #a855f7' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
          <div style={{ background: 'rgba(168, 85, 247, 0.2)', padding: '1rem', borderRadius: '50%' }}>
            <Edit size={32} color="#a855f7" />
          </div>
        </div>
        <h2 style={{ fontSize: '2rem', color: '#ffffff' }}>Edit PDF</h2>
        <p style={{ color: '#94a3b8' }}>Add text or simple annotations to your PDF document.</p>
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
            
            <div style={{ position: 'relative', width: '100%', marginBottom: '1.5rem' }}>
              <Type size={20} color="#94a3b8" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
              <input 
                type="text" 
                placeholder="Enter text to add to header..." 
                value={textToAdd}
                onChange={(e) => setTextToAdd(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem 0.75rem 3rem',
                  borderRadius: '8px',
                  border: '1px solid rgba(255,255,255,0.1)',
                  background: '#0f172a',
                  color: 'white',
                  fontSize: '1rem'
                }}
              />
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button className="btn btn-secondary" onClick={() => setFile(null)} style={{ background: 'rgba(255,255,255,0.05)', color: 'white' }}>
                Change File
              </button>
              <button 
                className="btn btn-primary" 
                onClick={addTextToPdf} 
                disabled={isProcessing || !textToAdd} 
                style={{ background: '#a855f7', border: 'none' }}
              >
                {isProcessing ? <RefreshCw className="animate-spin" size={20} /> : <Edit size={20} />}
                {isProcessing ? 'Processing...' : 'Apply Text'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EditPdf;
