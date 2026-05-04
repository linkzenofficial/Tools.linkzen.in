import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import ImageCompressor from './pages/ImageCompressor';
import FileCompressor from './pages/FileCompressor';
import PdfGenerator from './pages/PdfGenerator';
import PdfPasswordRemover from './pages/PdfPasswordRemover';
import BackgroundRemover from './pages/BackgroundRemover';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="image-compressor" element={<ImageCompressor />} />
        <Route path="file-compressor" element={<FileCompressor />} />
        <Route path="pdf-generator" element={<PdfGenerator />} />
        <Route path="pdf-password-remover" element={<PdfPasswordRemover />} />
        <Route path="background-remover" element={<BackgroundRemover />} />
      </Route>
    </Routes>
  );
}

export default App;
