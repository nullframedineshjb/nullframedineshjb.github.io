import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ResumeModal } from './components/ResumeModal';
import { ScrollToTop } from './components/ScrollToTop';
import { SmoothScroll } from './components/SmoothScroll';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';

function getBasename(): string {
  const base = import.meta.env.BASE_URL;
  if (!base || base === '/' || base === './') return '/';
  return base.endsWith('/') ? base.slice(0, -1) : base;
}

export function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <BrowserRouter basename={getBasename()}>
      <SmoothScroll />
      <ScrollToTop />

      <div className="app-shell">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>

        <Header onOpenResume={() => setResumeOpen(true)} />

        <main id="main-content" className="site-main">
          <Routes>
            <Route path="/" element={<HomePage onOpenResume={() => setResumeOpen(true)} />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="/projects" element={<Navigate to="/#projects" replace />} />
            <Route path="/experience" element={<Navigate to="/#experience" replace />} />
            <Route path="/certificates" element={<Navigate to="/#certificates" replace />} />
            <Route path="/contact" element={<Navigate to="/#contact" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer />

        <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </BrowserRouter>
  );
}

export default App;
