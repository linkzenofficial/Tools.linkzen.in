import React, { useState, useRef, useEffect } from 'react';
import { Image, Upload, RefreshCw, Download, FileText, AlertCircle } from 'lucide-react';
import { saveAs } from 'file-saver';
import * as pdfjsLib from 'pdfjs-dist';

// Set worker source from CDN
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

const PdfToJpg = () => {
  const [file, setFile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);
  const [pages, setPages] = useState([]);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    setError(null);
    setPages([]);
    if (e.target.files.length > 0) {
      const selectedFile = e.target.files[0];
      if (selectedFile.type !== 'application/pdf') {
        setError("Please select a valid PDF file.");
        return;
      }
      setFile(selectedFile);
    }
  };

  const convertToImages = async () => {
    if (!file) return;
    
    setIsProcessing(true);
    setError(null);
    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      const numPages = pdf.numPages;
      const imageUrls = [];

      for (let i = 1; i <= numPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 2.0 });
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        canvas.height = viewport.height;
        canvas.width = viewport.width;

        await page.render({ canvasContext: context, viewport: viewport }).promise;
        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        imageUrls.push({ id: i, dataUrl });
      }
      
      setPages(imageUrls);
    } catch (err) {
      console.error('Error converting PDF to JPG:', err);
      setError(`Failed to convert: ${err.message}`);
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadImage = (dataUrl, index) => {
    saveAs(dataUrl, `page_${index}.jpg`);
  };

  return (
    <div className="tool-container glass-panel" style={{ background: '#0f172a', border: '1px solid #eab308' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
          <div style={{ background: 'rgba(234, 179, 8, 0.2)', padding: '1rem', borderRadius: '50%' }}>
            <Image size={32} color="#eab308" />
          </div>
        </div>
        <h2 style={{ fontSize: '2rem', color: '#ffffff' }}>PDF to JPG</h2>
        <p style={{ color: '#94a3b8' }}>Extract all images or convert each page into a JPG image.</p>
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
          style={{ marginBottom: '2rem', padding: '2rem', borderColor: '#eab308' }}
        >
          <Upload className="dropzone-icon" color="#eab308" />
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
          {pages.length === 0 ? (
            <div className="glass-panel" style={{ 
              padding: '2rem', 
              width: '100%', 
              maxWidth: '500px',
              textAlign: 'center',
              marginBottom: '2rem',
              background: '#1e293b',
              borderColor: '#eab308'
            }}>
              <FileText size={48} color="#eab308" style={{ marginBottom: '1rem' }} />
              <h3 style={{ wordBreak: 'break-all', marginBottom: '1.5rem', color: '#ffffff' }}>{file.name}</h3>
              
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <button className="btn btn-secondary" onClick={() => setFile(null)} style={{ background: 'rgba(255,255,255,0.05)', color: 'white' }}>
                  Change File
                </button>
                <button 
                  className="btn btn-primary" 
                  onClick={convertToImages} 
                  disabled={isProcessing} 
                  style={{ background: '#eab308', border: 'none' }}
                >
                  {isProcessing ? <RefreshCw className="animate-spin" size={20} /> : <Image size={20} />}
                  {isProcessing ? 'Processing...' : 'Convert to JPG'}
                </button>
              </div>
            </div>
          ) : (
            <div style={{ width: '100%' }}>
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', 
                gap: '1.5rem',
                marginBottom: '2rem'
              }}>
                {pages.map((page, index) => (
                  <div key={page.id} className="glass-panel" style={{ 
                    padding: '1rem',
                    textAlign: 'center',
                    background: '#1e293b',
                    border: '1px solid rgba(255,255,255,0.1)'
                  }}>
                    <img src={page.dataUrl} alt={`Page ${index + 1}`} style={{ width: '100%', borderRadius: '4px', marginBottom: '1rem', boxShadow: '0 4px 10px rgba(0,0,0,0.3)' }} />
                    <p style={{ color: '#ffffff', fontSize: '0.9rem', marginBottom: '1rem' }}>Page {index + 1}</p>
                    <button 
                      onClick={() => downloadImage(page.dataUrl, index + 1)}
                      style={{ background: '#eab308', border: 'none', color: '#0f172a', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0 auto' }}
                    >
                      <Download size={16} /> JPG
                    </button>
                  </div>
                ))}
              </div>
              <div style={{ textAlign: 'center' }}>
                <button className="btn btn-secondary" onClick={() => { setFile(null); setPages([]); }} style={{ background: 'rgba(255,255,255,0.05)', color: 'white' }}>
                  Convert Another
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PdfToJpg;
