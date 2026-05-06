import React, { useState, useRef } from 'react';
import { Scan, Camera, RefreshCw, Download, X, AlertCircle } from 'lucide-react';
import { jsPDF } from 'jspdf';

const ScanToPdf = () => {
  const [stream, setStream] = useState(null);
  const [capturedImage, setCapturedImage] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);
  const videoRef = useRef(null);

  const startCamera = async () => {
    setError(null);
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      console.error('Error accessing camera:', err);
      setError("Could not access camera. Please ensure you have granted permission.");
    }
  };

  const captureImage = () => {
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(videoRef.current, 0, 0);
    const dataUrl = canvas.toDataURL('image/jpeg');
    setCapturedImage(dataUrl);
    stopCamera();
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const saveToPdf = () => {
    if (!capturedImage) return;
    setIsProcessing(true);
    try {
      const pdf = new jsPDF();
      const img = new Image();
      img.src = capturedImage;
      img.onload = () => {
        const imgWidth = pdf.internal.pageSize.getWidth();
        const imgHeight = (img.height * imgWidth) / img.width;
        pdf.addImage(capturedImage, 'JPEG', 0, 0, imgWidth, imgHeight);
        pdf.save('scanned_document.pdf');
        setIsProcessing(false);
      };
    } catch (err) {
      setError("Failed to generate PDF.");
      setIsProcessing(false);
    }
  };

  return (
    <div className="tool-container glass-panel" style={{ background: '#0f172a', border: '1px solid #ef4444' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
          <div style={{ background: 'rgba(239, 68, 68, 0.2)', padding: '1rem', borderRadius: '50%' }}>
            <Scan size={32} color="#ef4444" />
          </div>
        </div>
        <h2 style={{ fontSize: '2rem', color: '#ffffff' }}>Scan to PDF</h2>
        <p style={{ color: '#94a3b8' }}>Use your camera to capture documents and save them as PDF.</p>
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

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {!stream && !capturedImage && (
          <button className="btn btn-primary" onClick={startCamera} style={{ background: '#ef4444', border: 'none' }}>
            <Camera size={20} /> Start Camera
          </button>
        )}

        {stream && (
          <div className="glass-panel" style={{ padding: '1rem', background: '#1e293b', position: 'relative' }}>
            <video ref={videoRef} autoPlay playsInline style={{ width: '100%', maxWidth: '500px', borderRadius: '8px' }} />
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '1rem' }}>
              <button className="btn btn-secondary" onClick={stopCamera}>Cancel</button>
              <button className="btn btn-primary" onClick={captureImage} style={{ background: '#ef4444', border: 'none' }}>
                Capture
              </button>
            </div>
          </div>
        )}

        {capturedImage && (
          <div className="glass-panel" style={{ padding: '1rem', background: '#1e293b', textAlign: 'center' }}>
            <img src={capturedImage} alt="Captured" style={{ width: '100%', maxWidth: '400px', borderRadius: '8px', marginBottom: '1rem' }} />
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button className="btn btn-secondary" onClick={() => setCapturedImage(null)}>Retake</button>
              <button className="btn btn-primary" onClick={saveToPdf} disabled={isProcessing} style={{ background: '#ef4444', border: 'none' }}>
                {isProcessing ? <RefreshCw className="animate-spin" size={20} /> : <Download size={20} />}
                Save as PDF
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ScanToPdf;
