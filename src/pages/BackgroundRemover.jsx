import React, { useState, useRef, useEffect } from 'react';
import { removeBackground } from '@imgly/background-removal';
import { saveAs } from 'file-saver';
import { Wand2, Upload, Download, RefreshCw, AlertCircle } from 'lucide-react';

const BackgroundRemover = () => {
  const [originalFile, setOriginalFile] = useState(null);
  const [originalUrl, setOriginalUrl] = useState('');
  const [resultUrl, setResultUrl] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  useEffect(() => {
    return () => {
      if (originalUrl) URL.revokeObjectURL(originalUrl);
      if (resultUrl) URL.revokeObjectURL(resultUrl);
    };
  }, [originalUrl, resultUrl]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setOriginalFile(file);
      setOriginalUrl(URL.createObjectURL(file));
      setResultUrl('');
      setError('');
      setProgress(0);
    }
  };

  const handleRemoveBackground = async () => {
    if (!originalFile) return;

    setIsProcessing(true);
    setError('');
    setProgress(0);

    try {
      const blob = await removeBackground(originalFile, {
        progress: (key, current, total) => {
          // Calculate rough progress based on model loading and processing
          // This is an approximation as actual processing time varies
          if (total) {
            setProgress(Math.round((current / total) * 100));
          } else {
             // If total is unknown, just show a generic progress
             setProgress(prev => Math.min(prev + 5, 95));
          }
        }
      });
      
      setProgress(100);
      setResultUrl(URL.createObjectURL(blob));
    } catch (err) {
      console.error('Error removing background:', err);
      setError('Failed to remove background. Ensure you are connected to the internet to download the required models the first time.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!resultUrl) return;
    saveAs(resultUrl, `mahi_nobg_${originalFile.name.replace(/\.[^/.]+$/, "")}.png`);
  };

  return (
    <div className="tool-container glass-panel" style={{ maxWidth: '1000px' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
          <div style={{ background: 'rgba(139, 92, 246, 0.2)', padding: '1rem', borderRadius: '50%' }}>
            <Wand2 size={32} color="#8b5cf6" />
          </div>
        </div>
        <h2 style={{ fontSize: '2rem' }}>Background Remover</h2>
        <p>Erase image backgrounds instantly. Runs 100% locally in your browser for total privacy.</p>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          Note: The first time you run this, it will download a ~50MB AI model to your browser.
        </p>
      </div>

      {!originalFile ? (
        <div 
          className="dropzone"
          onClick={() => fileInputRef.current.click()}
        >
          <Upload className="dropzone-icon" color="#8b5cf6" />
          <h3 style={{ marginBottom: '0.5rem' }}>Click to Upload Image</h3>
          <p style={{ margin: 0 }}>Supports JPG, PNG, WebP</p>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept="image/*" 
            style={{ display: 'none' }} 
          />
        </div>
      ) : (
        <div className="animate-fade-in">
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr', 
            gap: '2rem', 
            marginBottom: '2rem',
            alignItems: 'start'
          }}>
            {/* Original Image */}
            <div className="glass-panel" style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)' }}>
              <h4 style={{ marginBottom: '1rem', textAlign: 'center' }}>Original</h4>
              <div style={{ 
                width: '100%', 
                aspectRatio: '1', 
                background: '#000', 
                borderRadius: '8px',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <img src={originalUrl} alt="Original" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
              </div>
            </div>

            {/* Result Image */}
            <div className="glass-panel" style={{ padding: '1rem', background: 'rgba(139, 92, 246, 0.05)', borderColor: 'rgba(139, 92, 246, 0.3)' }}>
              <h4 style={{ marginBottom: '1rem', textAlign: 'center', color: '#8b5cf6' }}>Result</h4>
              <div style={{ 
                width: '100%', 
                aspectRatio: '1', 
                background: 'repeating-conic-gradient(#333 0% 25%, #222 0% 50%) 50% / 20px 20px', 
                borderRadius: '8px',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative'
              }}>
                {resultUrl ? (
                  <img src={resultUrl} alt="Result" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                ) : isProcessing ? (
                  <div style={{ textAlign: 'center', color: '#8b5cf6' }}>
                    <RefreshCw className="animate-spin" size={48} style={{ marginBottom: '1rem' }} />
                    <p>Processing...</p>
                    {progress > 0 && <p style={{ fontSize: '0.875rem' }}>{progress}% (Downloading models if first run)</p>}
                  </div>
                ) : (
                  <p style={{ color: 'var(--text-secondary)' }}>Ready to process</p>
                )}
              </div>
            </div>
          </div>

          {error && (
            <div style={{ color: '#ef4444', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <AlertCircle size={16} />
              {error}
            </div>
          )}

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button className="btn btn-secondary" onClick={() => setOriginalFile(null)}>
              Cancel
            </button>
            {!resultUrl ? (
              <button 
                className="btn btn-primary" 
                onClick={handleRemoveBackground} 
                disabled={isProcessing}
                style={{ background: '#8b5cf6' }}
              >
                {isProcessing ? <RefreshCw className="animate-spin" size={20} /> : <Wand2 size={20} />}
                {isProcessing ? 'Removing Background...' : 'Remove Background'}
              </button>
            ) : (
              <button className="btn btn-primary" onClick={handleDownload} style={{ background: '#10b981' }}>
                <Download size={20} />
                Download Transparent PNG
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default BackgroundRemover;
