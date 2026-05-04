import React, { useState, useRef } from 'react';
import { PDFDocument } from 'pdf-lib';
import { saveAs } from 'file-saver';
import { Unlock, Upload, Download, RefreshCw, AlertCircle } from 'lucide-react';

const PdfPasswordRemover = () => {
  const [file, setFile] = useState(null);
  const [password, setPassword] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');
  const [unlockedBlob, setUnlockedBlob] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type === 'application/pdf') {
      setFile(selectedFile);
      setUnlockedBlob(null);
      setError('');
      setPassword('');
    }
  };

  const handleUnlock = async () => {
    if (!file || !password) {
      setError('Please provide both a file and a password.');
      return;
    }

    setIsProcessing(true);
    setError('');

    try {
      const arrayBuffer = await file.arrayBuffer();
      
      try {
        const pdfDoc = await PDFDocument.load(arrayBuffer, { password: password });
        
        // Save without encryption
        const pdfBytes = await pdfDoc.save();
        const blob = new Blob([pdfBytes], { type: 'application/pdf' });
        setUnlockedBlob(blob);
      } catch (e) {
        if (e.message && e.message.includes('Password')) {
          setError('Incorrect password. Please try again.');
        } else {
          throw e;
        }
      }
    } catch (err) {
      console.error('Error processing PDF:', err);
      setError('Failed to process the PDF. It might be corrupted or using an unsupported encryption type.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!unlockedBlob) return;
    saveAs(unlockedBlob, `mahi_unlocked_${file.name}`);
  };

  return (
    <div className="tool-container glass-panel">
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
          <div style={{ background: 'rgba(239, 68, 68, 0.2)', padding: '1rem', borderRadius: '50%' }}>
            <Unlock size={32} color="#ef4444" />
          </div>
        </div>
        <h2 style={{ fontSize: '2rem' }}>PDF Password Remover</h2>
        <p>Remove passwords from your PDF files securely in your browser. (Requires the current password to unlock)</p>
      </div>

      {!file ? (
        <div 
          className="dropzone"
          onClick={() => fileInputRef.current.click()}
        >
          <Upload className="dropzone-icon" color="#ef4444" />
          <h3 style={{ marginBottom: '0.5rem' }}>Click to Upload Locked PDF</h3>
          <p style={{ margin: 0 }}>.pdf files only</p>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept="application/pdf" 
            style={{ display: 'none' }} 
          />
        </div>
      ) : (
        <div className="animate-fade-in" style={{ maxWidth: '400px', margin: '0 auto' }}>
          <div style={{ 
            background: 'rgba(255,255,255,0.05)', 
            padding: '1rem', 
            borderRadius: '8px',
            marginBottom: '1.5rem',
            textAlign: 'center',
            wordBreak: 'break-all'
          }}>
            <p style={{ margin: 0, fontWeight: 500 }}>{file.name}</p>
            <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              {(file.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>

          {!unlockedBlob ? (
            <>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                  Enter current PDF password:
                </label>
                <input 
                  type="password" 
                  className="input-field"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              {error && (
                <div style={{ color: '#ef4444', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
                  <AlertCircle size={16} />
                  {error}
                </div>
              )}

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <button className="btn btn-secondary" onClick={() => setFile(null)}>
                  Cancel
                </button>
                <button 
                  className="btn btn-primary" 
                  onClick={handleUnlock} 
                  disabled={isProcessing || !password}
                  style={{ background: '#ef4444' }}
                >
                  {isProcessing ? <RefreshCw className="animate-spin" size={20} /> : <Unlock size={20} />}
                  {isProcessing ? 'Unlocking...' : 'Unlock PDF'}
                </button>
              </div>
            </>
          ) : (
            <div style={{ textAlign: 'center' }}>
              <div style={{ color: '#10b981', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                <Unlock size={24} />
                <span style={{ fontSize: '1.125rem', fontWeight: 500 }}>Successfully Unlocked!</span>
              </div>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <button className="btn btn-secondary" onClick={() => setFile(null)}>
                  Unlock Another
                </button>
                <button className="btn btn-primary" onClick={handleDownload} style={{ background: '#10b981' }}>
                  <Download size={20} />
                  Download Unlocked PDF
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PdfPasswordRemover;
