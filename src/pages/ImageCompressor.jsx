import React, { useState, useRef } from 'react';
import imageCompression from 'browser-image-compression';
import { saveAs } from 'file-saver';
import { Upload, Download, RefreshCw, Image as ImageIcon, AlertCircle } from 'lucide-react';

const ImageCompressor = () => {
  const [originalFile, setOriginalFile] = useState(null);
  const [compressedFile, setCompressedFile] = useState(null);
  const [isCompressing, setIsCompressing] = useState(false);
  const [quality, setQuality] = useState(0.7);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileChange = async (e) => {
    setError(null);
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setOriginalFile(file);
      setCompressedFile(null);
    }
  };

  const handleCompress = async () => {
    if (!originalFile) return;
    
    setIsCompressing(true);
    setError(null);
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
      setError('Error compressing image. Please try another one.');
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
    <div className="tool-container glass-panel" style={{ background: '#0f172a', border: '1px solid #3b82f6' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
          <div style={{ background: 'rgba(59, 130, 246, 0.2)', padding: '1rem', borderRadius: '50%' }}>
            <ImageIcon size={32} color="#3b82f6" />
          </div>
        </div>
        <h2 style={{ fontSize: '2rem', color: '#ffffff' }}>Image Compressor</h2>
        <p style={{ color: '#94a3b8' }}>Reduce image size without losing quality. Works instantly in your browser.</p>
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

      {!originalFile ? (
        <div 
          className="dropzone"
          onClick={() => fileInputRef.current.click()}
          style={{ borderColor: '#3b82f6' }}
        >
          <Upload className="dropzone-icon" color="#3b82f6" />
          <h3 style={{ marginBottom: '0.5rem', color: '#ffffff' }}>Click to Upload Image</h3>
          <p style={{ margin: 0, color: '#94a3b8' }}>Supports JPG, PNG, WebP</p>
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
            <div className="glass-panel" style={{ flex: 1, padding: '1.5rem', background: '#1e293b', border: '1px solid rgba(255,255,255,0.1)' }}>
              <h4 style={{ display: 'flex', justifyContent: 'space-between', color: '#ffffff' }}>
                Original
                <span style={{ color: '#94a3b8', fontWeight: 400 }}>{formatSize(originalFile.size)}</span>
              </h4>
              <div style={{ 
                height: '150px', 
                background: `url(${URL.createObjectURL(originalFile)}) center/contain no-repeat`,
                marginTop: '1rem',
                borderRadius: '8px'
              }} />
            </div>
            {compressedFile && (
              <div className="glass-panel" style={{ flex: 1, padding: '1.5rem', background: 'rgba(16, 185, 129, 0.1)', borderColor: '#10b981' }}>
                <h4 style={{ display: 'flex', justifyContent: 'space-between', color: '#10b981' }}>
                  Compressed
                  <span style={{ fontWeight: 400 }}>{formatSize(compressedFile.size)}</span>
                </h4>
                <div style={{ marginTop: '0.5rem', fontSize: '0.875rem', color: '#10b981' }}>
                  Saved {((originalFile.size - compressedFile.size) / originalFile.size * 100).toFixed(1)}%
                </div>
                <div style={{ 
                  height: '150px', 
                  background: `url(${URL.createObjectURL(compressedFile)}) center/contain no-repeat`,
                  marginTop: '1rem',
                  borderRadius: '8px'
                }} />
              </div>
            )}
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <label style={{ color: '#ffffff' }}>
                Compression Quality: {Math.round(quality * 100)}%
              </label>
            </div>
            <input 
              type="range" 
              min="0.1" 
              max="1" 
              step="0.1" 
              value={quality}
              onChange={(e) => setQuality(parseFloat(e.target.value))}
              style={{ width: '100%', cursor: 'pointer' }}
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button className="btn btn-secondary" onClick={() => { setOriginalFile(null); setCompressedFile(null); }} style={{ background: 'rgba(255,255,255,0.05)', color: '#ffffff' }}>
              Cancel
            </button>
            {!compressedFile ? (
              <button 
                className="btn btn-primary" 
                onClick={handleCompress} 
                disabled={isCompressing}
                style={{ background: '#3b82f6', border: 'none' }}
              >
                {isCompressing ? <RefreshCw className="animate-spin" size={20} /> : <ImageIcon size={20} />}
                {isCompressing ? 'Compressing...' : 'Compress Image'}
              </button>
            ) : (
              <button className="btn btn-primary" onClick={handleDownload} style={{ background: '#10b981', border: 'none' }}>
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
