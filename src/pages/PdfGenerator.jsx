import React, { useState, useRef } from 'react';
import { jsPDF } from 'jspdf';
import { FileText, Upload, Download, X, ArrowLeft, ArrowRight, RefreshCw } from 'lucide-react';

const PdfGenerator = () => {
  const [images, setImages] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const fileInputRef = useRef(null);

  const handleImageChange = (e) => {
    if (e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files).filter(file => file.type.startsWith('image/'));
      
      const newImagesPromises = newFiles.map(file => {
        return new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = (event) => {
            resolve({
              file,
              dataUrl: event.target.result,
              id: Math.random().toString(36).substring(7)
            });
          };
          reader.readAsDataURL(file);
        });
      });

      Promise.all(newImagesPromises).then(results => {
        setImages(prev => [...prev, ...results]);
      });
    }
  };

  const removeImage = (id) => {
    setImages(prev => prev.filter(img => img.id !== id));
  };

  const moveImage = (index, direction) => {
    if ((direction === -1 && index === 0) || (direction === 1 && index === images.length - 1)) return;
    
    const newImages = [...images];
    const temp = newImages[index];
    newImages[index] = newImages[index + direction];
    newImages[index + direction] = temp;
    setImages(newImages);
  };

  const generatePdf = async () => {
    if (images.length === 0) return;
    
    setIsGenerating(true);
    try {
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      for (let i = 0; i < images.length; i++) {
        if (i > 0) pdf.addPage();
        
        const imgProps = pdf.getImageProperties(images[i].dataUrl);
        const imgRatio = imgProps.width / imgProps.height;
        const pageRatio = pageWidth / pageHeight;

        let finalWidth, finalHeight;

        // Fit image within page keeping aspect ratio
        if (imgRatio > pageRatio) {
          finalWidth = pageWidth;
          finalHeight = pageWidth / imgRatio;
        } else {
          finalHeight = pageHeight;
          finalWidth = pageHeight * imgRatio;
        }

        const x = (pageWidth - finalWidth) / 2;
        const y = (pageHeight - finalHeight) / 2;

        pdf.addImage(images[i].dataUrl, 'JPEG', x, y, finalWidth, finalHeight);
      }

      pdf.save('mahi_generated_document.pdf');
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="tool-container glass-panel">
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
          <div style={{ background: 'rgba(245, 158, 11, 0.2)', padding: '1rem', borderRadius: '50%' }}>
            <FileText size={32} color="#f59e0b" />
          </div>
        </div>
        <h2 style={{ fontSize: '2rem' }}>Images to PDF Generator</h2>
        <p>Convert and merge multiple images into a single PDF document entirely in your browser.</p>
      </div>

      <div 
        className="dropzone"
        onClick={() => fileInputRef.current.click()}
        style={{ marginBottom: '2rem', padding: '2rem' }}
      >
        <Upload className="dropzone-icon" color="#f59e0b" />
        <h3 style={{ marginBottom: '0.5rem' }}>Click to Add Images</h3>
        <p style={{ margin: 0 }}>JPG, PNG formats supported</p>
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleImageChange} 
          accept="image/*"
          multiple
          style={{ display: 'none' }} 
        />
      </div>

      {images.length > 0 && (
        <div className="animate-fade-in">
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', 
            gap: '1rem',
            marginBottom: '2rem'
          }}>
            {images.map((img, index) => (
              <div key={img.id} className="glass-panel" style={{ 
                position: 'relative', 
                overflow: 'hidden',
                aspectRatio: '1',
                padding: '0.5rem',
                display: 'flex',
                flexDirection: 'column'
              }}>
                <img 
                  src={img.dataUrl} 
                  alt={`Upload ${index}`} 
                  style={{ width: '100%', height: 'calc(100% - 40px)', objectFit: 'contain', background: 'rgba(0,0,0,0.5)', borderRadius: '4px' }} 
                />
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                  <div style={{ display: 'flex', gap: '0.25rem' }}>
                    <button 
                      onClick={() => moveImage(index, -1)} 
                      disabled={index === 0}
                      style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', cursor: index === 0 ? 'not-allowed' : 'pointer', padding: '0.25rem', borderRadius: '4px', opacity: index === 0 ? 0.3 : 1 }}
                    >
                      <ArrowLeft size={16} />
                    </button>
                    <button 
                      onClick={() => moveImage(index, 1)} 
                      disabled={index === images.length - 1}
                      style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', cursor: index === images.length - 1 ? 'not-allowed' : 'pointer', padding: '0.25rem', borderRadius: '4px', opacity: index === images.length - 1 ? 0.3 : 1 }}
                    >
                      <ArrowRight size={16} />
                    </button>
                  </div>
                  <button 
                    onClick={() => removeImage(img.id)}
                    style={{ background: 'rgba(239, 68, 68, 0.2)', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '0.25rem', borderRadius: '4px' }}
                  >
                    <X size={16} />
                  </button>
                </div>
                <div style={{ position: 'absolute', top: '0.5rem', left: '0.5rem', background: 'rgba(0,0,0,0.7)', color: 'white', padding: '0.1rem 0.5rem', borderRadius: '10px', fontSize: '0.75rem' }}>
                  {index + 1}
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button className="btn btn-secondary" onClick={() => setImages([])}>
              Clear All
            </button>
            <button className="btn btn-primary" onClick={generatePdf} disabled={isGenerating} style={{ background: '#f59e0b' }}>
              {isGenerating ? <RefreshCw className="animate-spin" size={20} /> : <FileText size={20} />}
              {isGenerating ? 'Generating...' : `Generate PDF (${images.length} pages)`}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PdfGenerator;
