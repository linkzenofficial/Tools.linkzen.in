import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Image, FileArchive, FileText, Unlock, Wand2, ArrowRight, MessageCircle,
  Merge, SplitSquareHorizontal, Minimize, Presentation, Table, Edit,
  FileImage, PenTool, Stamp, RotateCw, Globe, Lock, Layers, Archive, 
  Wrench, Hash, Scan, Eye, GitCompare, EyeOff, Crop, FormInput, 
  Bot, Languages, RefreshCw, Sparkles
} from 'lucide-react';

/* Add this to your index.css or a style tag */
const cardStyles = `
  @keyframes glow {
    0% { box-shadow: 0 0 5px rgba(59, 130, 246, 0.2); }
    50% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.4); }
    100% { box-shadow: 0 0 5px rgba(59, 130, 246, 0.2); }
  }
  
  .live-card {
    position: relative;
    overflow: hidden;
    transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
  }
  
  .live-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      120deg,
      transparent,
      rgba(255, 255, 255, 0.1),
      transparent
    );
    transition: all 0.6s;
  }
  
  .live-card:hover::before {
    left: 100%;
  }

  .icon-wrapper {
    transition: all 0.3s ease;
  }
  
  .live-card:hover .icon-wrapper {
    transform: scale(1.1) rotate(5deg);
    filter: drop-shadow(0 0 8px currentColor);
  }
`;

const tools = [
  {
    id: 'merge-pdf',
    title: 'Merge PDF',
    description: 'Combine PDFs in the order you want with the easiest PDF merger available.',
    icon: <Merge size={32} color="#ef4444" />,
    path: '/merge-pdf',
    color: '#ef4444'
  },
  {
    id: 'split-pdf',
    title: 'Split PDF',
    description: 'Separate one page or a whole set for easy conversion into independent PDF files.',
    icon: <SplitSquareHorizontal size={32} color="#f97316" />,
    path: '/split-pdf',
    color: '#f97316'
  },
  {
    id: 'compress-pdf',
    title: 'Compress PDF',
    description: 'Reduce file size while optimizing for maximal PDF quality.',
    icon: <Minimize size={32} color="#22c55e" />,
    path: '/compress-pdf',
    color: '#22c55e'
  },
  {
    id: 'pdf-to-word',
    title: 'PDF to Word',
    description: 'Easily convert your PDF files into easy to edit DOC and DOCX documents.',
    icon: <FileText size={32} color="#3b82f6" />,
    path: '/pdf-to-word',
    color: '#3b82f6',
    isComingSoon: true
  },
  {
    id: 'pdf-to-powerpoint',
    title: 'PDF to PowerPoint',
    description: 'Turn your PDF files into easy to edit PPT and PPTX slideshows.',
    icon: <Presentation size={32} color="#f97316" />,
    path: '/pdf-to-powerpoint',
    color: '#f97316',
    isComingSoon: true
  },
  {
    id: 'pdf-to-excel',
    title: 'PDF to Excel',
    description: 'Pull data straight from PDFs into Excel spreadsheets in a few short seconds.',
    icon: <Table size={32} color="#22c55e" />,
    path: '/pdf-to-excel',
    color: '#22c55e',
    isComingSoon: true
  },
  {
    id: 'word-to-pdf',
    title: 'Word to PDF',
    description: 'Make DOC and DOCX files easy to read by converting them to PDF.',
    icon: <FileText size={32} color="#3b82f6" />,
    path: '/word-to-pdf',
    color: '#3b82f6',
    isComingSoon: true
  },
  {
    id: 'powerpoint-to-pdf',
    title: 'PowerPoint to PDF',
    description: 'Make PPT and PPTX slideshows easy to view by converting them to PDF.',
    icon: <Presentation size={32} color="#f97316" />,
    path: '/powerpoint-to-pdf',
    color: '#f97316',
    isComingSoon: true
  },
  {
    id: 'excel-to-pdf',
    title: 'Excel to PDF',
    description: 'Make EXCEL spreadsheets easy to read by converting them to PDF.',
    icon: <Table size={32} color="#22c55e" />,
    path: '/excel-to-pdf',
    color: '#22c55e',
    isComingSoon: true
  },
  {
    id: 'edit-pdf',
    title: 'Edit PDF',
    description: 'Add text, images, shapes or freehand annotations to a PDF document.',
    icon: <Edit size={32} color="#a855f7" />,
    path: '/edit-pdf',
    color: '#a855f7'
  },
  {
    id: 'pdf-to-jpg',
    title: 'PDF to JPG',
    description: 'Convert each PDF page into a JPG or extract all images contained in a PDF.',
    icon: <Image size={32} color="#eab308" />,
    path: '/pdf-to-jpg',
    color: '#eab308'
  },
  {
    id: 'jpg-to-pdf',
    title: 'JPG to PDF',
    description: 'Convert JPG images to PDF in seconds. Easily adjust orientation and margins.',
    icon: <FileImage size={32} color="#eab308" />,
    path: '/pdf-generator',
    color: '#eab308'
  },
  {
    id: 'sign-pdf',
    title: 'Sign PDF',
    description: 'Sign yourself or request electronic signatures from others.',
    icon: <PenTool size={32} color="#3b82f6" />,
    path: '/sign-pdf',
    color: '#3b82f6'
  },
  {
    id: 'watermark',
    title: 'Watermark',
    description: 'Stamp an image or text over your PDF in seconds.',
    icon: <Stamp size={32} color="#d946ef" />,
    path: '/watermark',
    color: '#d946ef'
  },
  {
    id: 'rotate-pdf',
    title: 'Rotate PDF',
    description: 'Rotate your PDFs the way you need them. You can even rotate multiple PDFs at once!',
    icon: <RotateCw size={32} color="#10b981" />,
    path: '/rotate-pdf',
    color: '#10b981'
  },
  {
    id: 'html-to-pdf',
    title: 'HTML to PDF',
    description: 'Convert webpages in HTML to PDF. Copy and paste the URL.',
    icon: <Globe size={32} color="#eab308" />,
    path: '/html-to-pdf',
    color: '#eab308'
  },
  {
    id: 'unlock-pdf',
    title: 'Unlock PDF',
    description: 'Remove PDF password security, giving you the freedom to use your PDFs as you want.',
    icon: <Unlock size={32} color="#ef4444" />,
    path: '/pdf-password-remover',
    color: '#ef4444'
  },
  {
    id: 'protect-pdf',
    title: 'Protect PDF',
    description: 'Protect PDF files with a password. Encrypt PDF documents.',
    icon: <Lock size={32} color="#3b82f6" />,
    path: '/protect-pdf',
    color: '#3b82f6'
  },
  {
    id: 'organize-pdf',
    title: 'Organize PDF',
    description: 'Sort pages of your PDF file however you like. Delete or add PDF pages.',
    icon: <Layers size={32} color="#f97316" />,
    path: '/organize-pdf',
    color: '#f97316'
  },
  {
    id: 'pdf-to-pdfa',
    title: 'PDF to PDF/A',
    description: 'Transform your PDF to PDF/A, the ISO-standardized version of PDF for long-term archiving.',
    icon: <Archive size={32} color="#3b82f6" />,
    path: '/pdf-to-pdfa',
    color: '#3b82f6'
  },
  {
    id: 'repair-pdf',
    title: 'Repair PDF',
    description: 'Repair a damaged PDF and recover data from corrupt PDF.',
    icon: <Wrench size={32} color="#22c55e" />,
    path: '/repair-pdf',
    color: '#22c55e'
  },
  {
    id: 'page-numbers',
    title: 'Page numbers',
    description: 'Add page numbers into PDFs with ease. Choose your positions, dimensions, typography.',
    icon: <Hash size={32} color="#d946ef" />,
    path: '/page-numbers',
    color: '#d946ef'
  },
  {
    id: 'scan-to-pdf',
    title: 'Scan to PDF',
    description: 'Capture document scans from your mobile device and send them instantly to your browser.',
    icon: <Scan size={32} color="#ef4444" />,
    path: '/scan-to-pdf',
    color: '#ef4444'
  },
  {
    id: 'ocr-pdf',
    title: 'OCR PDF',
    description: 'Easily convert scanned PDF into searchable and selectable documents.',
    icon: <Eye size={32} color="#8b5cf6" />,
    path: '/ocr-pdf',
    color: '#8b5cf6',
    isComingSoon: true
  },
  {
    id: 'compare-pdf',
    title: 'Compare PDF',
    description: 'Show a side-by-side document comparison and easily spot changes.',
    icon: <GitCompare size={32} color="#3b82f6" />,
    path: '/compare-pdf',
    color: '#3b82f6'
  },
  {
    id: 'redact-pdf',
    title: 'Redact PDF',
    description: 'Redact text and graphics to permanently remove sensitive information from a PDF.',
    icon: <EyeOff size={32} color="#3b82f6" />,
    path: '/redact-pdf',
    color: '#3b82f6'
  },
  {
    id: 'crop-pdf',
    title: 'Crop PDF',
    description: 'Crop margins of PDF documents or select specific areas.',
    icon: <Crop size={32} color="#a855f7" />,
    path: '/crop-pdf',
    color: '#a855f7'
  },
  {
    id: 'pdf-forms',
    title: 'PDF Forms',
    description: 'Detect form fields automatically, create interactive fillable PDFs, or fill PDF forms yourself.',
    icon: <FormInput size={32} color="#8b5cf6" />,
    path: '/pdf-forms',
    color: '#8b5cf6',
    isComingSoon: true
  },
  {
    id: 'ai-summarizer',
    title: 'AI Summarizer',
    description: 'Quickly generate concise summaries from articles, paragraphs, and essays.',
    icon: <Bot size={32} color="#8b5cf6" />,
    path: '/ai-summarizer',
    color: '#8b5cf6',
    isNew: true
  },
  {
    id: 'translate-pdf',
    title: 'Translate PDF',
    description: 'Easily translate PDF files powered by AI, keep fonts, layout perfectly intact.',
    icon: <Languages size={32} color="#8b5cf6" />,
    path: '/translate-pdf',
    color: '#8b5cf6',
    isNew: true
  },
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
    id: 'background-remover',
    title: 'Remove Background',
    description: 'Erase backgrounds from your photos using local AI processing.',
    icon: <Wand2 size={32} color="#8b5cf6" />,
    path: '/background-remover',
    color: '#8b5cf6'
  },
  {
    id: 'pdf-to-html',
    title: 'PDF to HTML',
    description: 'Convert PDF documents to HTML web pages while preserving layout.',
    icon: <Globe size={32} color="#3b82f6" />,
    path: '/pdf-to-html',
    color: '#3b82f6',
    isComingSoon: true
  },
  {
    id: 'pdf-to-txt',
    title: 'PDF to TXT',
    description: 'Extract all text content from your PDF files into a plain TXT file.',
    icon: <FileText size={32} color="#94a3b8" />,
    path: '/pdf-to-txt',
    color: '#94a3b8',
    isComingSoon: true
  },
  {
    id: 'extract-pdf-images',
    title: 'Extract Images',
    description: 'Pull all high-resolution images from within your PDF document.',
    icon: <Image size={32} color="#eab308" />,
    path: '/extract-pdf-images',
    color: '#eab308',
    isComingSoon: true
  },
  {
    id: 'flatten-pdf',
    title: 'Flatten PDF',
    description: 'Convert form fields and layers into a single static image layer.',
    icon: <Layers size={32} color="#10b981" />,
    path: '/flatten-pdf',
    color: '#10b981',
    isComingSoon: true
  },
  {
    id: 'pdf-metadata',
    title: 'Edit Metadata',
    description: 'Modify PDF properties like Title, Author, Subject, and Keywords.',
    icon: <Edit size={32} color="#f97316" />,
    path: '/pdf-metadata',
    color: '#f97316',
    isComingSoon: true
  },
  {
    id: 'optimize-pdf',
    title: 'Optimize for Web',
    description: 'Enable linearized PDF for faster viewing over the internet.',
    icon: <RefreshCw size={32} color="#22c55e" />,
    path: '/optimize-pdf',
    color: '#22c55e',
    isComingSoon: true
  },
  {
    id: 'sanitize-pdf',
    title: 'Sanitize PDF',
    description: 'Remove hidden sensitive information and metadata from PDF files.',
    icon: <Lock size={32} color="#ef4444" />,
    path: '/sanitize-pdf',
    color: '#ef4444',
    isComingSoon: true
  },
  {
    id: 'pdf-grayscale',
    title: 'PDF to GrayScale',
    description: 'Convert all colors in your PDF to black and white for cheaper printing.',
    icon: <Layers size={32} color="#64748b" />,
    path: '/pdf-grayscale',
    color: '#64748b',
    isComingSoon: true
  }
];

const Home = () => {
  return (
    <div style={{ paddingBottom: '4rem' }}>
      <style>{cardStyles}</style>
      <div style={{ textAlign: 'center', marginBottom: '3rem', marginTop: '1rem' }}>
        <h1 style={{ 
          fontSize: 'clamp(2rem, 8vw, 3.5rem)', 
          fontWeight: 800, 
          marginBottom: '1rem',
          color: 'var(--text-primary)',
          lineHeight: 1.1,
          padding: '0 1rem'
        }}>
          Every tool you need to work with PDFs
        </h1>
        <p style={{ fontSize: 'clamp(1rem, 4vw, 1.2rem)', maxWidth: '800px', margin: '0 auto', color: 'var(--text-secondary)', padding: '0 1.5rem' }}>
          All are 100% FREE and easy to use! Merge, split, compress, convert, rotate, unlock and watermark PDFs with just a few clicks.
        </p>
      </div>

      <div id="active-tools">
        <h2 style={{ fontSize: '1.75rem', marginBottom: '2rem', color: 'var(--text-primary)', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Sparkles size={24} color="var(--accent-color)" />
          Core PDF Utilities
        </h2>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(320px, 100%), 1fr))', 
          gap: '1.25rem',
          marginBottom: '4rem'
        }}>
          {tools.filter(t => !t.isComingSoon).map((tool) => (
            <Link to={tool.path} key={tool.id} style={{ textDecoration: 'none' }}>
              <div className="glass-panel live-card" style={{ 
                padding: '1.75rem', 
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                background: 'var(--card-bg)',
                border: `1px solid var(--card-border)`,
                borderRadius: '16px',
                color: tool.color
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.borderColor = tool.color;
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = `0 20px 40px -10px ${tool.color}30, 0 0 20px ${tool.color}20`;
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.borderColor = `var(--card-border)`;
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
              >
                {tool.isNew && (
                  <span style={{
                    position: 'absolute',
                    top: '0',
                    right: '0',
                    background: 'var(--accent-color)',
                    color: 'white',
                    fontSize: '0.65rem',
                    fontWeight: '800',
                    padding: '6px 14px',
                    borderBottomLeftRadius: '16px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    zIndex: 10,
                    boxShadow: '0 4px 10px rgba(59,130,246,0.3)'
                  }}>New!</span>
                )}
                
                <div className="icon-wrapper" style={{ 
                  marginBottom: '1.5rem',
                  display: 'inline-flex',
                  padding: '12px',
                  borderRadius: '12px',
                  background: `${tool.color}15`
                }}>
                  {tool.icon}
                </div>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '0.75rem', color: 'var(--text-primary)', fontWeight: '700' }}>{tool.title}</h3>
                <p style={{ flex: 1, margin: 0, fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>{tool.description}</p>
                
                <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '6px', color: tool.color, fontSize: '0.85rem', fontWeight: '600', opacity: 0.8 }}>
                  Get Started <ArrowRight size={14} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div id="coming-soon">
        <h2 style={{ fontSize: '1.75rem', marginBottom: '2rem', color: 'var(--text-primary)', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ width: '8px', height: '24px', background: 'var(--text-secondary)', borderRadius: '4px' }}></div>
          Advanced Tools (Coming Soon)
        </h2>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(320px, 100%), 1fr))', 
          gap: '1.25rem',
          marginBottom: '4rem'
        }}>
          {tools.filter(t => t.isComingSoon).map((tool) => (
            <Link to={tool.path} key={tool.id} style={{ textDecoration: 'none' }}>
              <div className="glass-panel live-card" style={{ 
                padding: '1.75rem', 
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                background: 'var(--card-bg)',
                border: `1px solid var(--card-border)`,
                borderRadius: '16px',
                opacity: 0.6
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.borderColor = tool.color;
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.opacity = '1';
                e.currentTarget.style.boxShadow = `0 15px 30px -10px ${tool.color}20`;
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.borderColor = `var(--card-border)`;
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.opacity = '0.6';
                e.currentTarget.style.boxShadow = 'none';
              }}
              >
                <span style={{
                  position: 'absolute',
                  top: '0',
                  right: '0',
                  background: 'var(--text-secondary)',
                  color: 'white',
                  fontSize: '0.65rem',
                  fontWeight: '800',
                  padding: '6px 14px',
                  borderBottomLeftRadius: '16px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  zIndex: 10
                }}>Coming Soon</span>
                
                <div className="icon-wrapper" style={{ 
                  marginBottom: '1.5rem',
                  display: 'inline-flex',
                  padding: '12px',
                  borderRadius: '12px',
                  background: 'var(--glass-border)'
                }}>
                  {tool.icon}
                </div>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '0.75rem', color: 'var(--text-primary)', fontWeight: '700' }}>{tool.title}</h3>
                <p style={{ flex: 1, margin: 0, fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>{tool.description}</p>
                
                <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: '600' }}>
                  Coming Soon <ArrowRight size={14} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Developer Credit Card */}
      <div className="glass-panel" style={{ 
        padding: '2.5rem', 
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        background: 'var(--card-bg)',
        border: '1px solid var(--card-border)',
        borderRadius: '16px',
        marginTop: '2rem'
      }}>
        <div style={{ 
          width: '90px', 
          height: '90px', 
          borderRadius: '50%', 
          background: 'white',
          marginBottom: '1.25rem',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '4px solid #10b981'
        }}>
          <img src="/logo.png" alt="Mahi" style={{ width: '80%', height: '80%', objectFit: 'contain' }} />
        </div>
        <h3 style={{ fontSize: '1.75rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Web Designer</h3>
        <p style={{ color: '#10b981', fontWeight: 700, fontSize: '1.1rem', marginBottom: '1.5rem' }}>Designed by Mahi</p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', width: '100%', maxWidth: '240px' }}>
          <a 
            href="https://www.instagram.com/habibul_cloud?igsh=MzBibnF0YnUxeWJy&utm_source=ig_contact_invite" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-primary"
            style={{ 
              borderRadius: '30px', 
              padding: '0.75rem 1.5rem',
              background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)',
              width: '100%',
              border: 'none',
              color: 'white',
              fontWeight: '600'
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
              borderRadius: '30px', 
              padding: '0.75rem 1.5rem',
              background: 'linear-gradient(45deg, #25D366, #128C7E)',
              width: '100%',
              border: 'none',
              color: 'white',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
          >
            <MessageCircle size={20} />
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export default Home;
