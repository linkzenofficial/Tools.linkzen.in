import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Image, 
  FileArchive, 
  FileText, 
  Unlock, 
  Wand2,
  ArrowRight,
  MessageCircle
} from 'lucide-react';

const tools = [
  {
    id: 'image-compressor',
    title: 'Image Compressor',
    description: 'Reduce image file size without losing quality. Works instantly in your browser.',
    icon: <Image size={32} color="#3b82f6" />,
    path: '/image-compressor',
    color: '#3b82f6'
  },
  {
    id: 'file-compressor',
    title: 'File Compressor (ZIP)',
    description: 'Bundle multiple files into a compressed ZIP archive quickly and securely.',
    icon: <FileArchive size={32} color="#10b981" />,
    path: '/file-compressor',
    color: '#10b981'
  },
  {
    id: 'pdf-generator',
    title: 'PDF Generator',
    description: 'Convert and merge your images into a single, highly-optimized PDF document.',
    icon: <FileText size={32} color="#f59e0b" />,
    path: '/pdf-generator',
    color: '#f59e0b'
  },
  {
    id: 'pdf-password-remover',
    title: 'Unlock PDF',
    description: 'Remove password protection from your PDF files instantly. 100% private.',
    icon: <Unlock size={32} color="#ef4444" />,
    path: '/pdf-password-remover',
    color: '#ef4444'
  },
  {
    id: 'background-remover',
    title: 'Remove Background',
    description: 'Erase backgrounds from your photos using local AI processing.',
    icon: <Wand2 size={32} color="#8b5cf6" />,
    path: '/background-remover',
    color: '#8b5cf6'
  }
];

const Home = () => {
  return (
    <div>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ 
          fontSize: '3.5rem', 
          fontWeight: 800, 
          marginBottom: '1rem',
          background: 'linear-gradient(to right, #3b82f6, #8b5cf6)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          lineHeight: 1.2
        }}>
          Powerful Tools, <br/>Zero Compromise.
        </h1>
        <p style={{ fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto', color: 'var(--text-secondary)' }}>
          A suite of essential utility tools designed for speed, privacy, and simplicity. 
          Everything runs entirely in your browser.
        </p>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
        gap: '2rem' 
      }}>
        {tools.map((tool) => (
          <Link to={tool.path} key={tool.id} style={{ textDecoration: 'none' }}>
            <div className="glass-panel" style={{ 
              padding: '2rem', 
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = `0 12px 40px -10px ${tool.color}40`;
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'var(--glass-shadow)';
            }}
            >
              <div style={{ 
                background: `linear-gradient(135deg, ${tool.color}20, transparent)`,
                width: '64px',
                height: '64px',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.5rem',
                border: `1px solid ${tool.color}40`
              }}>
                {tool.icon}
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{tool.title}</h3>
              <p style={{ flex: 1, marginBottom: '1.5rem' }}>{tool.description}</p>
              
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.5rem', 
                color: tool.color,
                fontWeight: 600,
                marginTop: 'auto'
              }}>
                Try Now <ArrowRight size={18} />
              </div>
            </div>
          </Link>
        ))}

        {/* Developer Credit Card */}
        <div className="glass-panel" style={{ 
          padding: '2rem', 
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(139, 92, 246, 0.1))',
          border: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <div style={{ 
            width: '80px', 
            height: '80px', 
            borderRadius: '50%', 
            background: 'white',
            marginBottom: '1rem',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '3px solid var(--accent-color)'
          }}>
            <img src="/logo.png" alt="Mahi" style={{ width: '80%', height: '80%', objectFit: 'contain' }} />
          </div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>Web Designer</h3>
          <p style={{ color: 'var(--accent-color)', fontWeight: 600, marginBottom: '1rem' }}>Designed by Mahi</p>
          <a 
            href="https://www.instagram.com/habibul_cloud?igsh=MzBibnF0YnUxeWJy&utm_source=ig_contact_invite" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-primary"
            style={{ 
              borderRadius: '20px', 
              padding: '0.5rem 1.5rem',
              background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)',
              width: '100%',
              maxWidth: '220px'
            }}
          >
            Follow on Instagram
          </a>
          <a 
            href="https://wa.me/919101358240" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-primary"
            style={{ 
              borderRadius: '20px', 
              padding: '0.5rem 1.5rem',
              background: 'linear-gradient(45deg, #25D366, #128C7E)',
              marginTop: '0.75rem',
              width: '100%',
              maxWidth: '220px'
            }}
          >
            <MessageCircle size={18} style={{ marginRight: '8px' }} />
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export default Home;
