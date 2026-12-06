import { Navbar } from './components/Navbar';
import { HeroHud } from './components/HeroHud';
import { ProjectsSection } from './components/ProjectsSection';
import { StackSection } from './components/StackSection';
import { AboutContactSection } from './components/AboutContactSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0D0D0F] text-[#F1F5F9]">
      <Navbar />
      <main>
        <HeroHud />
        <ProjectsSection />
        <StackSection />
        <AboutContactSection />
      </main>
    </div>
  );
}
