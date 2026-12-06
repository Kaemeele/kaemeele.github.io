import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroHud } from './components/HeroHud';
import { ProjectsSection } from './components/ProjectsSection';
import { StackSection } from './components/StackSection';
import { AboutContactSection } from './components/AboutContactSection';
import { CvModal } from './components/CvModal';

export default function App() {
  const [cvOpen, setCvOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0D0D0F] text-[#F1F5F9]">
      <div className="print:hidden">
        <Navbar onOpenCv={() => setCvOpen(true)} />
        <main>
          <HeroHud />
          <ProjectsSection />
          <StackSection />
          <AboutContactSection />
        </main>
      </div>
      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}
