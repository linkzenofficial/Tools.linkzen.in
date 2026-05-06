import React, { useState, useRef } from 'react';
import { Bot, Upload, RefreshCw, Download, FileText, AlertCircle, Sparkles } from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';

pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

const AiSummarizer = () => {
  const [file, setFile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);
  const [summary, setSummary] = useState('');
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    setError(null);
    setSummary('');
    if (e.target.files.length > 0) {
      const selectedFile = e.target.files[0];
      if (selectedFile.type !== 'application/pdf') {
        setError("Please select a valid PDF file.");
        return;
      }
      setFile(selectedFile);
    }
  };

  const generateSummary = async () => {
    if (!file) return;
    
    setIsProcessing(true);
    setError(null);
    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      let fullText = '';

      // Extract text from first 10 pages for summary
      for (let i = 1; i <= Math.min(pdf.numPages, 10); i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        fullText += textContent.items.map(item => item.str).join(' ') + ' ';
      }

      if (!fullText.trim()) {
        throw new Error("No text found in the document to summarize.");
      }

      // Simple Extractive Summarization: Pick first few sentences and some key sentences
      const sentences = fullText.split(/[.!?]+/).filter(s => s.trim().length > 20);
      const summarySentences = sentences.slice(0, 5); // First 5 sentences
      
      // Add a couple of sentences from the middle/end
      if (sentences.length > 10) {
        summarySentences.push(sentences[Math.floor(sentences.length / 2)]);
        summarySentences.push(sentences[sentences.length - 1]);
      }

      setSummary(summarySentences.join('. ') + '.');
      
    } catch (err) {
      console.error('Error summarizing PDF:', err);
      setError(`Failed to summarize: ${err.message}`);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="tool-container glass-panel" style={{ background: '#0f172a', border: '1px solid #8b5cf6' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
          <div style={{ background: 'rgba(139, 92, 246, 0.2)', padding: '1rem', borderRadius: '50%' }}>
            <Bot size={32} color="#8b5cf6" />
          </div>
        </div>
        <h2 style={{ fontSize: '2rem', color: '#ffffff' }}>AI Summarizer</h2>
        <p style={{ color: '#94a3b8' }}>Get key insights and summaries from long PDF documents instantly.</p>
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
            
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button className="btn btn-secondary" onClick={() => setFile(null)} style={{ background: 'rgba(255,255,255,0.05)', color: 'white' }}>
                Change File
              </button>
              <button 
                className="btn btn-primary" 
                onClick={generateSummary} 
                disabled={isProcessing} 
                style={{ background: '#8b5cf6', border: 'none' }}
              >
                {isProcessing ? <RefreshCw className="animate-spin" size={20} /> : <Sparkles size={20} />}
                {isProcessing ? 'Analyzing...' : 'Summarize with AI'}
              </button>
            </div>
          </div>

          {summary && (
            <div className="glass-panel animate-fade-in" style={{ padding: '2rem', background: '#0f172a', width: '100%', border: '1px solid rgba(139, 92, 246, 0.3)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: '#8b5cf6' }}>
                <Sparkles size={20} />
                <h4 style={{ margin: 0, fontSize: '1.2rem' }}>AI Generated Summary</h4>
              </div>
              <p style={{ color: '#ffffff', lineHeight: '1.7', fontSize: '1.1rem', whiteSpace: 'pre-wrap' }}>
                {summary}
              </p>
              <button 
                onClick={() => {
                  const blob = new Blob([summary], { type: 'text/plain' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = 'summary.txt';
                  a.click();
                }}
                style={{ marginTop: '1.5rem', background: 'rgba(255,255,255,0.05)', border: 'none', color: '#94a3b8', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' }}
              >
                Download Summary (.txt)
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AiSummarizer;
