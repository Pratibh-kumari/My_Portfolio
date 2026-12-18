import { portfolioData } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CaseStudies } from './components/CaseStudies';
import { ReportsSection } from './components/ReportsSection';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-[#0b0f17] text-slate-200">
      <Navbar name={portfolioData.profile.name} />
      <main>
        <Hero />
        <CaseStudies />
        <ReportsSection />
        <ExperienceTimeline />
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
