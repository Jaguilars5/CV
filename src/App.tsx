import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EducationDocumentsSection } from './components/EducationDocumentsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PdfViewerModal } from './components/PdfViewerModal';
import { SkillsSection } from './components/SkillsSection';
import { useCvData } from './hooks/useCvData';
import { useTheme } from './hooks/useTheme';
import type { DocumentItem } from './types/cv';

export function App() {
  const { isDark, toggleTheme } = useTheme();
  const { cvData, language, setLanguage, t } = useCvData();
  const [selectedDocument, setSelectedDocument] = useState<DocumentItem | null>(null);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);

  const handleDownloadCv = useCallback(async () => {
    if (isGeneratingPdf) {
      return;
    }

    setIsGeneratingPdf(true);
    setPdfError(null);

    try {
      const { downloadCvPdf } = await import('./lib/generateCvPdf');
      await downloadCvPdf(cvData);
    } catch (error) {
      console.error('Error generating PDF:', error);
      setPdfError(t('ui.errors.pdfGeneration'));
    } finally {
      setIsGeneratingPdf(false);
    }
  }, [cvData, isGeneratingPdf, t]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAFAFA] text-[#0A0A0A] dark:bg-[#0A0A0A] dark:text-[#FAFAFA]">
        <Navbar
          shortName={cvData.profile.shortName}
          initials={cvData.profile.initials}
          isDark={isDark}
          onToggleTheme={toggleTheme}
          language={language}
          onChangeLanguage={setLanguage}
          onDownloadCv={handleDownloadCv}
          isGeneratingPdf={isGeneratingPdf}
        />

        {pdfError && (
          <div
            role="alert"
            className="border-b border-[#0A0A0A] bg-[#0A0A0A] px-4 py-2.5 text-center text-xs text-white dark:border-[#FAFAFA] dark:bg-[#FAFAFA] dark:text-[#0A0A0A]"
          >
            {pdfError}
          </div>
        )}

        <main>
          <Hero
            profile={cvData.profile}
            socialLinks={cvData.contact.socialLinks}
            hasDocuments={cvData.documents.items.length > 0}
            onDownloadCv={handleDownloadCv}
            isGeneratingPdf={isGeneratingPdf}
          />
          <AboutSection profile={cvData.profile} />
          <ExperienceSection data={cvData.experience} />
          <EducationDocumentsSection
            education={cvData.education}
            documents={cvData.documents}
            onSelectDocument={setSelectedDocument}
          />
          <SkillsSection data={cvData.skills} />
          <ContactSection
            data={cvData.contact}
            onDownloadCv={handleDownloadCv}
            isGeneratingPdf={isGeneratingPdf}
          />
        </main>

        <Footer fullName={cvData.profile.fullName} />

        <PdfViewerModal
          documentItem={selectedDocument}
          onClose={() => setSelectedDocument(null)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
