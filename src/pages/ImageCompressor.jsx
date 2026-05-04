import React, { useState, useRef } from 'react';
import imageCompression from 'browser-image-compression';
import { saveAs } from 'file-saver';
import { Upload, Download, RefreshCw, Image as ImageIcon } from 'lucide-react';

const ImageCompressor = () => {
  const [originalFile, setOriginalFile] = useState(null);
  const [compressedFile, setCompressedFile] = useState(null);
  const [isCompressing, setIsCompressing] = useState(false);
  const [quality, setQuality] = useState(0.5);
  const [isPremium, setIsPremium] = useState(false);
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setOriginalFile(file);
      setCompressedFile(null);
    }
  };

  const handleCompress = async () => {
    if (!originalFile) return;
    
    if (quality > 0.5 && !isPremium) {
      setShowPremiumModal(true);
      return;
    }

    setIsCompressing(true);
    try {
      const options = {
        maxSizeMB: 1,
        maxWidthOrHeight: 1920,
        useWebWorker: true,
        initialQuality: quality
      };

      const compressed = await imageCompression(originalFile, options);
      setCompressedFile(compressed);
    } catch (error) {
      console.error('Error compressing image:', error);
      alert('Error compressing image. Please try another one.');
    } finally {
      setIsCompressing(false);
    }
  };

  const formatSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleDownload = () => {
    if (!compressedFile) return;
    saveAs(compressedFile, `mahi_compressed_${originalFile.name}`);
  };

  return (
    <div className="tool-container glass-panel">
      {showPremiumModal && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.8)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 1000,
          backdropFilter: 'blur(8px)'
        }}>
          <div className="glass-panel" style={{ padding: '3rem', maxWidth: '400px', textAlign: 'center' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>✨ Go Premium</h2>
            <p style={{ marginBottom: '2rem' }}>High-quality compression (above 50%) is a premium feature. Unlock all tools and maximum quality for just $5/month.</p>
            <div style={{ display: 'flex', gap: '1rem', flexDirection: 'column' }}>
              <button className="btn btn-primary" onClick={() => { setIsPremium(true); setShowPremiumModal(false); }}>
                Upgrade Now
              </button>
              <button className="btn btn-secondary" onClick={() => setShowPremiumModal(false)}>
                Maybe Later
              </button>
            </div>
          </div>
        </div>
      )}

      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
          <div style={{ background: 'rgba(59, 130, 246, 0.2)', padding: '1rem', borderRadius: '50%' }}>
            <ImageIcon size={32} color="#3b82f6" />
          </div>
        </div>
        <h2 style={{ fontSize: '2rem' }}>Image Compressor</h2>
        <p>Reduce image size without losing quality. Your images never leave your browser.</p>
        {!isPremium && <span style={{ fontSize: '0.75rem', background: 'rgba(255,255,255,0.1)', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>Free Version</span>}
      </div>

      {!originalFile ? (
        <div 
          className="dropzone"
          onClick={() => fileInputRef.current.click()}
        >
          <Upload className="dropzone-icon" />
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
          <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
            <div className="glass-panel" style={{ flex: 1, padding: '1.5rem', background: 'rgba(255,255,255,0.05)' }}>
              <h4 style={{ display: 'flex', justifyContent: 'space-between' }}>
                Original
                <span style={{ color: 'var(--text-secondary)', fontWeight: 400 }}>{formatSize(originalFile.size)}</span>
              </h4>
            </div>
            {compressedFile && (
              <div className="glass-panel" style={{ flex: 1, padding: '1.5rem', background: 'rgba(16, 185, 129, 0.1)', borderColor: 'rgba(16, 185, 129, 0.3)' }}>
                <h4 style={{ display: 'flex', justifyContent: 'space-between', color: '#10b981' }}>
                  Compressed
                  <span style={{ fontWeight: 400 }}>{formatSize(compressedFile.size)}</span>
                </h4>
                <div style={{ marginTop: '0.5rem', fontSize: '0.875rem', color: '#10b981' }}>
                  Saved {((originalFile.size - compressedFile.size) / originalFile.size * 100).toFixed(1)}%
                </div>
              </div>
            )}
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <label>
                Compression Quality: {Math.round(quality * 100)}%
              </label>
              {quality > 0.5 && !isPremium && (
                <span style={{ color: '#f59e0b', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <ImageIcon size={12} /> Premium Only
                </span>
              )}
            </div>
            <input 
              type="range" 
              min="0.1" 
              max="1" 
              step="0.1" 
              value={quality}
              onChange={(e) => setQuality(parseFloat(e.target.value))}
              style={{ 
                width: '100%', 
                cursor: 'pointer',
                accentColor: quality > 0.5 && !isPremium ? '#94a3b8' : 'var(--accent-color)'
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button className="btn btn-secondary" onClick={() => { setOriginalFile(null); setCompressedFile(null); }}>
              Cancel
            </button>
            {!compressedFile ? (
              <button 
                className="btn btn-primary" 
                onClick={handleCompress} 
                disabled={isCompressing}
                style={{
                  background: quality > 0.5 && !isPremium ? 'linear-gradient(to right, #94a3b8, #64748b)' : 'var(--accent-color)'
                }}
              >
                {isCompressing ? <RefreshCw className="animate-spin" size={20} /> : <ImageIcon size={20} />}
                {quality > 0.5 && !isPremium ? 'Unlock Premium' : (isCompressing ? 'Compressing...' : 'Compress Image')}
              </button>
            ) : (
              <button className="btn btn-primary" onClick={handleDownload} style={{ background: '#10b981' }}>
                <Download size={20} />
                Download Compressed
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageCompressor;
