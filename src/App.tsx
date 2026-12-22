import { MotionConfig } from 'framer-motion';
import { SmoothScrollProvider } from './components/SmoothScrollProvider';
import { ReadingProgress } from './components/ReadingProgress';
import { EditorialNav } from './components/EditorialNav';
import { HeroCover } from './components/HeroCover';
import { EditorialIntro } from './components/EditorialIntro';
import { AchievementsSection } from './components/AchievementsSection';
import { MetricsSection } from './components/MetricsSection';
import { LookbookGallery } from './components/LookbookGallery';
import { FooterColophon } from './components/FooterColophon';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F0]">
          <ReadingProgress />
          <EditorialNav />
          <main>
            <HeroCover />
            <EditorialIntro />
            <AchievementsSection />
            <MetricsSection />
            <LookbookGallery />
          </main>
          <FooterColophon />
        </div>
      </SmoothScrollProvider>
    </MotionConfig>
  );
}
