import React from 'react';
import { MotionConfig } from 'framer-motion';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { BackToTop } from './components/common/BackToTop';
import { CustomCursor } from './components/common/CustomCursor';
import { Preloader } from './components/common/Preloader';
import { ResumeModal, useResumeDownload } from './components/common/ResumeModal';
import { ScrollProgress } from './components/common/ScrollProgress';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { ThemeProvider } from './context/ThemeContext';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';

const AppShell: React.FC = () => {
  const location = useLocation();
  const { modalOpen, setModalOpen, checking, pdfAvailable, handleDownloadResume } =
    useResumeDownload();

  return (
    <div className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[110] focus:rounded-xl focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      <ScrollProgress />
      <CustomCursor />
      <Preloader />

      <Navbar onDownloadResume={handleDownloadResume} resumeLoading={checking} />

      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <HomePage onDownloadResume={handleDownloadResume} resumeLoading={checking} />
          }
        />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <Footer />
      <BackToTop />

      <ResumeModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        pdfAvailable={pdfAvailable}
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <BrowserRouter>
          <AppShell />
        </BrowserRouter>
      </ThemeProvider>
    </MotionConfig>
  );
};

export default App;
