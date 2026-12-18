import { portfolioData } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MetricsStrip } from './components/MetricsStrip';
import { CaseStudies } from './components/CaseStudies';
import { ProjectArchive } from './components/ProjectArchive';
import { WorkReport } from './components/WorkReport';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { SkillsMatrix } from './components/SkillsMatrix';
import { CredentialsSection } from './components/CredentialsSection';
import { Footer } from './components/Footer';

export function App() {
  const {
    profile,
    keyMetrics,
    caseStudies,
    archiveProjects,
    experience,
    ctfActivity,
    skillGroups,
    education,
    achievements,
    certifications,
  } = portfolioData;

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-200">
      <Navbar profile={profile} />
      <main>
        <Hero profile={profile} />
        <MetricsStrip metrics={keyMetrics} />
        <CaseStudies caseStudies={caseStudies} />
        <ProjectArchive projects={archiveProjects} />
        <WorkReport caseStudies={caseStudies} archiveProjects={archiveProjects} />
        <ExperienceTimeline experiences={experience} ctfActivity={ctfActivity} />
        <SkillsMatrix skillGroups={skillGroups} />
        <CredentialsSection
          education={education}
          achievements={achievements}
          certifications={certifications}
        />
      </main>
      <Footer profile={profile} />
    </div>
  );
}

export default App;
