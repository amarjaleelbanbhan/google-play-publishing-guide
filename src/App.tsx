import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { ViewMode } from './types/guide';
import { GUIDE_STEPS } from './data/guideSteps';
import { useTheme } from './hooks/useTheme';
import { useChecklist } from './hooks/useChecklist';
import { useKeyboardShortcut } from './hooks/useKeyboardShortcut';

// Layout & 3D
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { MobileDrawer } from './components/layout/MobileDrawer';
import { FloatingParticles } from './components/3d/FloatingParticles';

// Landing Page Components
import { Hero } from './components/landing/Hero';
import { FeatureGrid } from './components/landing/FeatureGrid';
import { InteractiveTimeline } from './components/landing/InteractiveTimeline';
import { InteractivePreview } from './components/landing/InteractivePreview';
import { LandingFAQ } from './components/landing/LandingFAQ';
import { CallToAction } from './components/landing/CallToAction';

// New 2026 Interactive Views
import { InteractiveRoadmap } from './components/landing/InteractiveRoadmap';
import { DeveloperToolkit } from './components/tools/DeveloperToolkit';
import { PublishingSimulator } from './components/tools/PublishingSimulator';
import { MistakesPrevention } from './components/tools/MistakesPrevention';

// Guide Components
import { GuideSidebar } from './components/guide/GuideSidebar';
import { StepDetail } from './components/guide/StepDetail';
import { StepNavigation } from './components/guide/StepNavigation';
import { ReadingProgress } from './components/guide/ReadingProgress';

// Checklist Components
import { ChecklistDashboard } from './components/checklist/ChecklistDashboard';

// Tools Components
import { PolicyChecker } from './components/tools/PolicyChecker';
import { DataSafetyGenerator } from './components/tools/DataSafetyGenerator';

// Resource & FAQ Components
import { ResourcesView } from './components/resources/ResourcesView';
import { FaqView } from './components/faq/FaqView';

// UI Modals & Notifications
import { SearchModal } from './components/search/SearchModal';
import { Toast } from './components/ui/Toast';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [currentView, setCurrentView] = useState<ViewMode>('landing');
  const [activeStepId, setActiveStepId] = useState<string>('step-1-1');

  // Search Modal state
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Toast state
  const [toast, setToast] = useState<{ isVisible: boolean; message: string; type: 'success' | 'error' | 'info' }>({
    isVisible: false,
    message: '',
    type: 'success',
  });

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#4285F4', '#EA4335', '#FBBC04', '#34A853', '#6366F1'],
      });
    } catch (e) {
      // Confetti fallback
    }
  };

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ isVisible: true, message, type });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, isVisible: false }));
    }, 3500);
  };

  // Keyboard shortcut Cmd+K / Ctrl+K
  useKeyboardShortcut({ key: 'k', metaOrControl: true }, () => {
    setIsSearchOpen((prev) => !prev);
  });

  // Checklist Hook
  const {
    items: checklistItems,
    toggleItem,
    updateItemNotes,
    resetChecklist,
    exportChecklistJSON,
    importChecklistJSON,
    completedCount,
    totalCount,
    completionPercentage,
    criticalPercentage,
    criticalCompletedCount,
    criticalItems,
  } = useChecklist();

  // Selected guide step
  const activeStep = GUIDE_STEPS.find((s) => s.id === activeStepId) || GUIDE_STEPS[0];
  const isStepDone = checklistItems.find((i) => i.stepId === activeStep.id)?.completed || false;

  const handleSelectView = (view: ViewMode) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectStep = (stepId: string) => {
    setActiveStepId(stepId);
    setCurrentView('guide');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 transition-colors selection:bg-[#4285F4]/30 selection:text-blue-200 relative overflow-hidden">
      {/* 3D Background Floating Ambient Particles */}
      <FloatingParticles />

      {/* Scroll Reading Progress Bar for Guide mode */}
      {currentView === 'guide' && <ReadingProgress />}

      {/* Main Navbar */}
      <Navbar
        currentView={currentView}
        onSelectView={handleSelectView}
        onOpenSearch={() => setIsSearchOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
        checklistProgress={completionPercentage}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      />

      {/* Main Content Area */}
      <main className="min-h-[calc(100vh-16rem)] relative z-10">
        {/* LANDING VIEW */}
        {currentView === 'landing' && (
          <div>
            <Hero onSelectView={handleSelectView} completionPercentage={completionPercentage} />
            <FeatureGrid onSelectView={handleSelectView} />
            <InteractiveTimeline onSelectStep={handleSelectStep} onSelectView={handleSelectView} />
            <InteractivePreview onSelectView={handleSelectView} />
            <LandingFAQ onSelectView={handleSelectView} />
            <CallToAction onSelectView={handleSelectView} />
          </div>
        )}

        {/* ROADMAP VIEW */}
        {currentView === 'roadmap' && (
          <InteractiveRoadmap onSelectView={handleSelectView} />
        )}

        {/* TOOLKIT VIEW */}
        {currentView === 'toolkit' && (
          <DeveloperToolkit />
        )}

        {/* SIMULATOR VIEW */}
        {currentView === 'simulator' && (
          <PublishingSimulator onSelectView={handleSelectView} />
        )}

        {/* REJECTION MISTAKES VIEW */}
        {currentView === 'mistakes' && (
          <MistakesPrevention onSelectView={handleSelectView} />
        )}

        {/* GUIDE VIEW */}
        {currentView === 'guide' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <div className="flex flex-col lg:flex-row gap-8 items-start">
              {/* Sidebar */}
              <GuideSidebar
                activeStepId={activeStepId}
                onSelectStep={setActiveStepId}
                checklistItems={checklistItems}
              />

              {/* Step Detail Content */}
              <div className="flex-1 space-y-8 w-full">
                <StepDetail
                  step={activeStep}
                  isCompleted={isStepDone}
                  onToggleComplete={(sId) => {
                    const checkItem = checklistItems.find((i) => i.stepId === sId);
                    if (checkItem) {
                      toggleItem(checkItem.id);
                      if (!isStepDone) triggerConfetti();
                      showToast(
                        !isStepDone
                          ? `Step ${activeStep.stepNumber} marked as completed!`
                          : `Step ${activeStep.stepNumber} status updated.`
                      );
                    }
                  }}
                />

                <StepNavigation
                  currentStepId={activeStepId}
                  onSelectStep={setActiveStepId}
                  isCompleted={isStepDone}
                  onToggleComplete={(sId) => {
                    const checkItem = checklistItems.find((i) => i.stepId === sId);
                    if (checkItem) {
                      toggleItem(checkItem.id);
                      if (!isStepDone) triggerConfetti();
                      showToast(!isStepDone ? 'Step completed!' : 'Step status updated.');
                    }
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {/* CHECKLIST VIEW */}
        {currentView === 'checklist' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <ChecklistDashboard
              items={checklistItems}
              onToggleItem={(id) => {
                toggleItem(id);
                triggerConfetti();
                showToast('Checklist status updated');
              }}
              onUpdateItemNotes={(id, notes) => {
                updateItemNotes(id, notes);
                showToast('Note saved');
              }}
              onResetChecklist={resetChecklist}
              onExportJSON={exportChecklistJSON}
              onImportJSON={importChecklistJSON}
              completionPercentage={completionPercentage}
              completedCount={completedCount}
              totalCount={totalCount}
              criticalPercentage={criticalPercentage}
              criticalCompletedCount={criticalCompletedCount}
              criticalTotalCount={criticalItems.length}
              onSelectStep={handleSelectStep}
              onSelectView={handleSelectView}
              showToast={showToast}
            />
          </div>
        )}

        {/* POLICY TOOLS VIEW */}
        {currentView === 'tools' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
            <PolicyChecker />
            <DataSafetyGenerator />
          </div>
        )}

        {/* RESOURCES VIEW */}
        {currentView === 'resources' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <ResourcesView />
          </div>
        )}

        {/* FAQ VIEW */}
        {currentView === 'faq' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <FaqView onSelectStep={handleSelectStep} onSelectView={handleSelectView} />
          </div>
        )}
      </main>

      {/* Global Footer */}
      <Footer onSelectView={handleSelectView} />

      {/* Global Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectStep={handleSelectStep}
        onSelectView={handleSelectView}
      />

      {/* Mobile Menu Drawer */}
      <MobileDrawer
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        currentView={currentView}
        onSelectView={handleSelectView}
        onOpenSearch={() => setIsSearchOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
        checklistProgress={completionPercentage}
      />

      {/* Toast Notification */}
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={() => setToast((prev) => ({ ...prev, isVisible: false }))}
      />
    </div>
  );
}
