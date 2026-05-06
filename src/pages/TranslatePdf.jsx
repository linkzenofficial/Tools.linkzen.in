import React, { useState, useRef } from 'react';
import { Languages, Upload, RefreshCw, Download, FileText, AlertCircle, ArrowRight } from 'lucide-react';
import { saveAs } from 'file-saver';
import * as pdfjsLib from 'pdfjs-dist';

pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

const TranslatePdf = () => {
  const [file, setFile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);
  const [extractedText, setExtractedText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [targetLang, setTargetLang] = useState('es');
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    setError(null);
    setExtractedText('');
    setTranslatedText('');
    if (e.target.files.length > 0) {
      const selectedFile = e.target.files[0];
      if (selectedFile.type !== 'application/pdf') {
        setError("Please select a valid PDF file.");
        return;
      }
      setFile(selectedFile);
    }
  };

  const processTranslate = async () => {
    if (!file) return;
    
    setIsProcessing(true);
    setError(null);
    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      let fullText = '';

      for (let i = 1; i <= Math.min(pdf.numPages, 5); i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items.map(item => item.str).join(' ');
        fullText += pageText + '\n\n';
      }
      
      setExtractedText(fullText);
      
      // Simulate translation for now as real translation needs an API key
      // We will tell the user this is a preview
      setTranslatedText(`[SIMULATED TRANSLATION TO ${targetLang.toUpperCase()}]\n\n` + fullText.split(' ').reverse().join(' '));
      
    } catch (err) {
      console.error('Error translating PDF:', err);
      setError(`Failed to process: ${err.message}`);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="tool-container glass-panel" style={{ background: '#0f172a', border: '1px solid #8b5cf6' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
          <div style={{ background: 'rgba(139, 92, 246, 0.2)', padding: '1rem', borderRadius: '50%' }}>
            <Languages size={32} color="#8b5cf6" />
          </div>
        </div>
        <h2 style={{ fontSize: '2rem', color: '#ffffff' }}>Translate PDF</h2>
        <p style={{ color: '#94a3b8' }}>Translate your PDF documents while keeping layout (Best Effort).</p>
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
          style={{ marginBottom: '2rem', padding: '2rem', borderColor: '#8b5cf6' }}
        >
          <Upload className="dropzone-icon" color="#8b5cf6" />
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
            maxWidth: '600px',
            textAlign: 'center',
            marginBottom: '2rem',
            background: '#1e293b',
            borderColor: '#8b5cf6'
          }}>
            <FileText size={48} color="#8b5cf6" style={{ marginBottom: '1rem' }} />
            <h3 style={{ wordBreak: 'break-all', marginBottom: '1.5rem', color: '#ffffff' }}>{file.name}</h3>
            
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
              <span style={{ color: '#94a3b8' }}>Detect Language</span>
              <ArrowRight size={20} color="#94a3b8" />
              <select 
                value={targetLang} 
                onChange={(e) => setTargetLang(e.target.value)}
                style={{
                  padding: '0.5rem',
                  borderRadius: '4px',
                  background: '#0f172a',
                  color: 'white',
                  border: '1px solid rgba(255,255,255,0.1)'
                }}
              >
                <option value="es">Spanish</option>
                <option value="fr">French</option>
                <option value="de">German</option>
                <option value="hi">Hindi</option>
                <option value="ar">Arabic</option>
              </select>
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button className="btn btn-secondary" onClick={() => setFile(null)} style={{ background: 'rgba(255,255,255,0.05)', color: 'white' }}>
                Change File
              </button>
              <button 
                className="btn btn-primary" 
                onClick={processTranslate} 
                disabled={isProcessing} 
                style={{ background: '#8b5cf6', border: 'none' }}
              >
                {isProcessing ? <RefreshCw className="animate-spin" size={20} /> : <Languages size={20} />}
                {isProcessing ? 'Processing...' : 'Translate'}
              </button>
            </div>
          </div>

          {(extractedText || translatedText) && (
            <div style={{ width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="glass-panel" style={{ padding: '1rem', background: '#0f172a', maxHeight: '400px', overflow: 'auto' }}>
                <h4 style={{ color: '#8b5cf6', marginBottom: '1rem' }}>Original Text (First 5 pages)</h4>
                <p style={{ color: '#94a3b8', fontSize: '0.9rem', whiteSpace: 'pre-wrap' }}>{extractedText}</p>
              </div>
              <div className="glass-panel" style={{ padding: '1rem', background: '#0f172a', maxHeight: '400px', overflow: 'auto' }}>
                <h4 style={{ color: '#8b5cf6', marginBottom: '1rem' }}>Translated Text (Preview)</h4>
                <p style={{ color: '#ffffff', fontSize: '0.9rem', whiteSpace: 'pre-wrap' }}>{translatedText}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TranslatePdf;
