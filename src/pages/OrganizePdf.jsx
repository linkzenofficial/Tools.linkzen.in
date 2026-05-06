import React, { useState, useRef } from 'react';
import { PDFDocument } from 'pdf-lib';
import { Layers, Upload, X, ArrowLeft, ArrowRight, RefreshCw, FileText } from 'lucide-react';
import { saveAs } from 'file-saver';

const OrganizePdf = () => {
  const [file, setFile] = useState(null);
  const [pages, setPages] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileChange = async (e) => {
    if (e.target.files.length > 0) {
      const selectedFile = e.target.files[0];
      if (selectedFile.type !== 'application/pdf') {
        alert("Please select a valid PDF file.");
        return;
      }

      setIsProcessing(true);
      try {
        const reader = new FileReader();
        reader.onload = async (event) => {
          const pdfDoc = await PDFDocument.load(event.target.result);
          const count = pdfDoc.getPageCount();
          const pageList = [];
          for (let i = 0; i < count; i++) {
            pageList.push({ id: i, originalIndex: i });
          }
          setPages(pageList);
          setFile({
            dataUrl: event.target.result,
            name: selectedFile.name
          });
          setIsProcessing(false);
        };
        reader.readAsArrayBuffer(selectedFile);
      } catch (err) {
        alert("Error loading PDF: " + err.message);
        setIsProcessing(false);
      }
    }
  };

  const movePage = (index, direction) => {
    if ((direction === -1 && index === 0) || (direction === 1 && index === pages.length - 1)) return;
    const newPages = [...pages];
    const temp = newPages[index];
    newPages[index] = newPages[index + direction];
    newPages[index + direction] = temp;
    setPages(newPages);
  };

  const removePage = (index) => {
    if (pages.length <= 1) {
      alert("Cannot remove the last page.");
      return;
    }
    setPages(pages.filter((_, i) => i !== index));
  };

  const saveOrganizedPdf = async () => {
    if (!file) return;
    setIsProcessing(true);
    try {
      const pdfDoc = await PDFDocument.load(file.dataUrl);
      const newPdf = await PDFDocument.create();
      
      const indicesToCopy = pages.map(p => p.originalIndex);
      const copiedPages = await newPdf.copyPages(pdfDoc, indicesToCopy);
      copiedPages.forEach(p => newPdf.addPage(p));

      const pdfBytes = await newPdf.save();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      saveAs(blob, `organized_${file.name}`);
    } catch (err) {
      alert("Error saving PDF: " + err.message);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="tool-container glass-panel" style={{ background: '#0f172a', border: '1px solid #f97316' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
          <div style={{ background: 'rgba(249, 115, 22, 0.2)', padding: '1rem', borderRadius: '50%' }}>
            <Layers size={32} color="#f97316" />
          </div>
        </div>
        <h2 style={{ fontSize: '2rem', color: '#ffffff' }}>Organize PDF</h2>
        <p style={{ color: '#94a3b8' }}>Rearrange or delete pages in your PDF document.</p>
      </div>

      {!file ? (
        <div 
          className="dropzone"
          onClick={() => fileInputRef.current.click()}
          style={{ marginBottom: '2rem', padding: '2rem', borderColor: '#f97316' }}
        >
          <Upload className="dropzone-icon" color="#f97316" />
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
        <div className="animate-fade-in">
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', 
            gap: '1rem',
            marginBottom: '2rem'
          }}>
            {pages.map((p, index) => (
              <div key={p.id} className="glass-panel" style={{ 
                position: 'relative', 
                padding: '1rem',
                textAlign: 'center',
                background: '#1e293b',
                border: '1px solid rgba(255,255,255,0.1)'
              }}>
                <FileText size={32} color="#f97316" style={{ marginBottom: '0.5rem' }} />
                <p style={{ fontSize: '0.8rem', color: '#ffffff' }}>Page {p.originalIndex + 1}</p>
                
                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.25rem', marginTop: '0.5rem' }}>
                  <button onClick={() => movePage(index, -1)} disabled={index === 0} style={{ padding: '0.2rem', borderRadius: '4px', background: 'rgba(255,255,255,0.1)', color: 'white', border: 'none', cursor: 'pointer' }}>
                    <ArrowLeft size={14} />
                  </button>
                  <button onClick={() => removePage(index)} style={{ padding: '0.2rem', borderRadius: '4px', background: 'rgba(239, 68, 68, 0.2)', color: '#ef4444', border: 'none', cursor: 'pointer' }}>
                    <X size={14} />
                  </button>
                  <button onClick={() => movePage(index, 1)} disabled={index === pages.length - 1} style={{ padding: '0.2rem', borderRadius: '4px', background: 'rgba(255,255,255,0.1)', color: 'white', border: 'none', cursor: 'pointer' }}>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button className="btn btn-secondary" onClick={() => setFile(null)} style={{ background: 'rgba(255,255,255,0.05)', color: 'white' }}>
              Cancel
            </button>
            <button 
              className="btn btn-primary" 
              onClick={saveOrganizedPdf} 
              disabled={isProcessing} 
              style={{ background: '#f97316', border: 'none' }}
            >
              {isProcessing ? <RefreshCw className="animate-spin" size={20} /> : <Download size={20} />}
              {isProcessing ? 'Processing...' : 'Save Changes'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrganizePdf;
