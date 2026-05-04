import React, { useState, useRef } from 'react';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { FileArchive, Upload, Download, X, RefreshCw } from 'lucide-react';

const FileCompressor = () => {
  const [files, setFiles] = useState([]);
  const [isCompressing, setIsCompressing] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files);
      setFiles((prev) => [...prev, ...newFiles]);
    }
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleCompress = async () => {
    if (files.length === 0) return;
    
    setIsCompressing(true);
    try {
      const zip = new JSZip();
      
      files.forEach(file => {
        zip.file(file.name, file);
      });

      const content = await zip.generateAsync({ 
        type: 'blob',
        compression: 'DEFLATE',
        compressionOptions: {
          level: 6
        }
      });
      
      saveAs(content, 'mahi_compressed.zip');
    } catch (error) {
      console.error('Error generating zip:', error);
      alert('Failed to compress files.');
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

  const totalSize = files.reduce((acc, file) => acc + file.size, 0);

  return (
    <div className="tool-container glass-panel">
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '1rem', borderRadius: '50%' }}>
            <FileArchive size={32} color="#10b981" />
          </div>
        </div>
        <h2 style={{ fontSize: '2rem' }}>File Compressor (ZIP)</h2>
        <p>Bundle and compress multiple files into a single ZIP archive securely in your browser.</p>
      </div>

      <div 
        className="dropzone"
        onClick={() => fileInputRef.current.click()}
        style={{ marginBottom: '2rem', padding: '2rem' }}
      >
        <Upload className="dropzone-icon" color="#10b981" />
        <h3 style={{ marginBottom: '0.5rem' }}>Click to Add Files</h3>
        <p style={{ margin: 0 }}>Any file type is supported</p>
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          multiple
          style={{ display: 'none' }} 
        />
      </div>

      {files.length > 0 && (
        <div className="animate-fade-in">
          <div style={{ 
            background: 'rgba(0,0,0,0.2)', 
            borderRadius: '8px', 
            padding: '1rem',
            marginBottom: '1rem',
            maxHeight: '300px',
            overflowY: 'auto'
          }}>
            <h4 style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>
              Selected Files ({files.length})
              <span>Total: {formatSize(totalSize)}</span>
            </h4>
            
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {files.map((file, index) => (
                <li key={index} style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  padding: '0.75rem 0',
                  borderBottom: index !== files.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', overflow: 'hidden' }}>
                    <FileArchive size={16} color="var(--text-secondary)" />
                    <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '300px' }}>
                      {file.name}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{formatSize(file.size)}</span>
                    <button 
                      onClick={() => removeFile(index)}
                      style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer', display: 'flex', padding: '0.25rem' }}
                    >
                      <X size={16} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem' }}>
            <button className="btn btn-secondary" onClick={() => setFiles([])}>
              Clear All
            </button>
            <button className="btn btn-primary" onClick={handleCompress} disabled={isCompressing} style={{ background: '#10b981' }}>
              {isCompressing ? <RefreshCw className="animate-spin" size={20} /> : <Download size={20} />}
              {isCompressing ? 'Zipping...' : 'Compress to ZIP'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FileCompressor;
