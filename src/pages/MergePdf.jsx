import React, { useState, useRef } from 'react';
import { PDFDocument } from 'pdf-lib';
import { Merge, Upload, X, ArrowLeft, ArrowRight, RefreshCw, FileText, AlertCircle } from 'lucide-react';
import { saveAs } from 'file-saver';

const MergePdf = () => {
  const [files, setFiles] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    setError(null);
    if (e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files).filter(file => file.type === 'application/pdf');
      
      if (newFiles.length === 0) {
        setError("Please select valid PDF files.");
        return;
      }

      const newFilesPromises = newFiles.map(file => {
        return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = (event) => {
            resolve({
              file,
              dataUrl: event.target.result,
              id: Math.random().toString(36).substring(7),
              name: file.name
            });
          };
          reader.onerror = (err) => reject(err);
          reader.readAsArrayBuffer(file);
        });
      });

      Promise.all(newFilesPromises).then(results => {
        setFiles(prev => [...prev, ...results]);
      }).catch(err => {
        console.error("Error reading files:", err);
        setError("Failed to read some files.");
      });
    }
  };

  const removeFile = (id) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  };

  const moveFile = (index, direction) => {
    if ((direction === -1 && index === 0) || (direction === 1 && index === files.length - 1)) return;
    
    const newFiles = [...files];
    const temp = newFiles[index];
    newFiles[index] = newFiles[index + direction];
    newFiles[index + direction] = temp;
    setFiles(newFiles);
  };

  const mergePdfs = async () => {
    if (files.length < 2) {
      setError("Please upload at least 2 PDF files to merge.");
      return;
    }
    
    setIsProcessing(true);
    setError(null);
    try {
      console.log("Starting PDF merge...");
      const mergedPdf = await PDFDocument.create();

      for (let i = 0; i < files.length; i++) {
        console.log(`Processing file ${i + 1}: ${files[i].name}`);
        const pdfBytes = files[i].dataUrl;
        const pdfDoc = await PDFDocument.load(pdfBytes, { ignoreEncryption: true });
        const pageIndices = pdfDoc.getPageIndices();
        console.log(`Copying ${pageIndices.length} pages...`);
        const copiedPages = await mergedPdf.copyPages(pdfDoc, pageIndices);
        copiedPages.forEach((page) => mergedPdf.addPage(page));
      }

      console.log("Saving merged PDF...");
      const mergedPdfBytes = await mergedPdf.save();
      const blob = new Blob([mergedPdfBytes], { type: 'application/pdf' });
      saveAs(blob, 'merged_document.pdf');
      console.log("Merge complete!");
    } catch (err) {
      console.error('Error merging PDF:', err);
      setError(`Failed to merge PDFs: ${err.message}. Ensure files are not password protected.`);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="tool-container glass-panel" style={{ background: '#0f172a', border: '1px solid #ef4444' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
          <div style={{ background: 'rgba(239, 68, 68, 0.2)', padding: '1rem', borderRadius: '50%' }}>
            <Merge size={32} color="#ef4444" />
          </div>
        </div>
        <h2 style={{ fontSize: '2rem', color: '#ffffff' }}>Merge PDF</h2>
        <p style={{ color: '#94a3b8' }}>Combine multiple PDFs into a single document.</p>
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

      <div 
        className="dropzone"
        onClick={() => fileInputRef.current.click()}
        style={{ marginBottom: '2rem', padding: '2rem', borderColor: '#ef4444' }}
      >
        <Upload className="dropzone-icon" color="#ef4444" />
        <h3 style={{ marginBottom: '0.5rem', color: '#ffffff' }}>Click to Add PDF Files</h3>
        <p style={{ margin: 0, color: '#94a3b8' }}>Select multiple PDF files to merge</p>
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          accept="application/pdf"
          multiple
          style={{ display: 'none' }} 
        />
      </div>

      {files.length > 0 && (
        <div className="animate-fade-in">
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', 
            gap: '1rem',
            marginBottom: '2rem'
          }}>
            {files.map((f, index) => (
              <div key={f.id} className="glass-panel" style={{ 
                position: 'relative', 
                overflow: 'hidden',
                padding: '1rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                background: '#1e293b',
                border: '1px solid rgba(255,255,255,0.1)'
              }}>
                <FileText size={40} color="#ef4444" style={{ marginBottom: '0.75rem' }} />
                <p style={{ fontSize: '0.8rem', color: '#ffffff', width: '100%', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {f.name}
                </p>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem', width: '100%' }}>
                  <div style={{ display: 'flex', gap: '0.25rem' }}>
                    <button 
                      onClick={(e) => { e.stopPropagation(); moveFile(index, -1); }} 
                      disabled={index === 0}
                      style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', cursor: index === 0 ? 'not-allowed' : 'pointer', padding: '0.25rem', borderRadius: '4px', opacity: index === 0 ? 0.3 : 1 }}
                    >
                      <ArrowLeft size={16} />
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); moveFile(index, 1); }} 
                      disabled={index === files.length - 1}
                      style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', cursor: index === files.length - 1 ? 'not-allowed' : 'pointer', padding: '0.25rem', borderRadius: '4px', opacity: index === files.length - 1 ? 0.3 : 1 }}
                    >
                      <ArrowRight size={16} />
                    </button>
                  </div>
                  <button 
                    onClick={(e) => { e.stopPropagation(); removeFile(f.id); }}
                    style={{ background: 'rgba(239, 68, 68, 0.2)', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '0.25rem', borderRadius: '4px' }}
                  >
                    <X size={16} />
                  </button>
                </div>
                <div style={{ position: 'absolute', top: '0.5rem', left: '0.5rem', background: '#ef4444', color: 'white', padding: '0.1rem 0.5rem', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold' }}>
                  {index + 1}
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button className="btn btn-secondary" onClick={() => setFiles([])} style={{ background: 'rgba(255,255,255,0.05)', color: '#ffffff' }}>
              Clear All
            </button>
            <button className="btn btn-primary" onClick={mergePdfs} disabled={isProcessing || files.length < 2} style={{ background: '#ef4444', border: 'none' }}>
              {isProcessing ? <RefreshCw className="animate-spin" size={20} /> : <Merge size={20} />}
              {isProcessing ? 'Merging...' : `Merge PDFs`}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MergePdf;
