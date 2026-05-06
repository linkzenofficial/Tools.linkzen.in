import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import ImageCompressor from './pages/ImageCompressor';
import FileCompressor from './pages/FileCompressor';
import PdfGenerator from './pages/PdfGenerator';
import PdfPasswordRemover from './pages/PdfPasswordRemover';
import BackgroundRemover from './pages/BackgroundRemover';

import MergePdf from './pages/MergePdf';
import ProtectPdf from './pages/ProtectPdf';
import RotatePdf from './pages/RotatePdf';
import SplitPdf from './pages/SplitPdf';
import Watermark from './pages/Watermark';
import OrganizePdf from './pages/OrganizePdf';
import PageNumbers from './pages/PageNumbers';
import CropPdf from './pages/CropPdf';
import SignPdf from './pages/SignPdf';
import CompressPdf from './pages/CompressPdf';
import HtmlToPdf from './pages/HtmlToPdf';
import PdfToJpg from './pages/PdfToJpg';
import TranslatePdf from './pages/TranslatePdf';
import RepairPdf from './pages/RepairPdf';
import PdfToPdfa from './pages/PdfToPdfa';
import RedactPdf from './pages/RedactPdf';
import ScanToPdf from './pages/ScanToPdf';
import AiSummarizer from './pages/AiSummarizer';
import EditPdf from './pages/EditPdf';
import ComparePdf from './pages/ComparePdf';
import ComingSoon from './pages/ComingSoon';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        
        {/* Foundation tools */}
        <Route path="image-compressor" element={<ImageCompressor />} />
        <Route path="file-compressor" element={<FileCompressor />} />
        <Route path="pdf-generator" element={<PdfGenerator />} />
        <Route path="pdf-password-remover" element={<PdfPasswordRemover />} />
        <Route path="background-remover" element={<BackgroundRemover />} />
        
        {/* Core PDF tools */}
        <Route path="merge-pdf" element={<MergePdf />} />
        <Route path="split-pdf" element={<SplitPdf />} />
        <Route path="compress-pdf" element={<CompressPdf />} />
        <Route path="rotate-pdf" element={<RotatePdf />} />
        <Route path="watermark" element={<Watermark />} />
        <Route path="protect-pdf" element={<ProtectPdf />} />
        <Route path="unlock-pdf" element={<PdfPasswordRemover />} />
        
        {/* Document tools */}
        <Route path="organize-pdf" element={<OrganizePdf />} />
        <Route path="page-numbers" element={<PageNumbers />} />
        <Route path="crop-pdf" element={<CropPdf />} />
        <Route path="sign-pdf" element={<SignPdf />} />
        <Route path="redact-pdf" element={<RedactPdf />} />
        <Route path="edit-pdf" element={<EditPdf />} />
        
        {/* Conversion & Advanced tools */}
        <Route path="html-to-pdf" element={<HtmlToPdf />} />
        <Route path="pdf-to-jpg" element={<PdfToJpg />} />
        <Route path="translate-pdf" element={<TranslatePdf />} />
        <Route path="repair-pdf" element={<RepairPdf />} />
        <Route path="pdf-to-pdfa" element={<PdfToPdfa />} />
        <Route path="scan-to-pdf" element={<ScanToPdf />} />
        <Route path="ai-summarizer" element={<AiSummarizer />} />
        <Route path="compare-pdf" element={<ComparePdf />} />
        
        {/* Remaining format converters (require backend) */}
        <Route path="pdf-to-word" element={<ComingSoon title="PDF to Word" />} />
        <Route path="pdf-to-powerpoint" element={<ComingSoon title="PDF to PowerPoint" />} />
        <Route path="pdf-to-excel" element={<ComingSoon title="PDF to Excel" />} />
        <Route path="word-to-pdf" element={<ComingSoon title="Word to PDF" />} />
        <Route path="powerpoint-to-pdf" element={<ComingSoon title="PowerPoint to PDF" />} />
        <Route path="excel-to-pdf" element={<ComingSoon title="Excel to PDF" />} />
        <Route path="ocr-pdf" element={<ComingSoon title="OCR PDF" />} />
        <Route path="pdf-forms" element={<ComingSoon title="PDF Forms" />} />
        <Route path="pdf-to-html" element={<ComingSoon title="PDF to HTML" />} />
        <Route path="pdf-to-txt" element={<ComingSoon title="PDF to TXT" />} />
        <Route path="extract-pdf-images" element={<ComingSoon title="Extract Images" />} />
        <Route path="flatten-pdf" element={<ComingSoon title="Flatten PDF" />} />
        <Route path="pdf-metadata" element={<ComingSoon title="Edit Metadata" />} />
        <Route path="optimize-pdf" element={<ComingSoon title="Optimize for Web" />} />
        <Route path="sanitize-pdf" element={<ComingSoon title="Sanitize PDF" />} />
        <Route path="pdf-grayscale" element={<ComingSoon title="PDF to GrayScale" />} />
      </Route>
    </Routes>
  );
}

export default App;
