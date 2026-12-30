import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TrustAndCommunity } from './components/TrustAndCommunity';
import { ServicesSection } from './components/ServicesSection';
import { GuaranteesAndProcess } from './components/GuaranteesAndProcess';
import { ReviewsSection } from './components/ReviewsSection';
import { ProtectionAndFinancing } from './components/ProtectionAndFinancing';
import { FaqAndOffers } from './components/FaqAndOffers';
import { ContactAndAreas } from './components/ContactAndAreas';
import { Footer } from './components/Footer';
import { ScheduleModal } from './components/ScheduleModal';
import { VideoModal, type VideoInfo } from './components/VideoModal';

export default function App() {
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [presetService, setPresetService] = useState('');
  const [activeVideo, setActiveVideo] = useState<VideoInfo | null>(null);

  const handleOpenSchedule = (service?: string) => {
    setPresetService(service || 'General Plumbing Repair');
    setScheduleOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#333333]">
      <Header onOpenSchedule={handleOpenSchedule} />

      <main className="flex-1">
        <HeroSection onOpenSchedule={handleOpenSchedule} />
        <TrustAndCommunity
          onOpenSchedule={handleOpenSchedule}
          onOpenVideo={setActiveVideo}
        />
        <ServicesSection
          onOpenSchedule={handleOpenSchedule}
          onOpenVideo={setActiveVideo}
        />
        <GuaranteesAndProcess />
        <ReviewsSection />
        <ProtectionAndFinancing onOpenSchedule={handleOpenSchedule} />
        <FaqAndOffers onOpenSchedule={handleOpenSchedule} />
        <ContactAndAreas onOpenSchedule={handleOpenSchedule} />
      </main>

      <Footer onOpenSchedule={handleOpenSchedule} />

      <ScheduleModal
        open={scheduleOpen}
        presetService={presetService}
        onClose={() => setScheduleOpen(false)}
      />

      <VideoModal
        video={activeVideo}
        onClose={() => setActiveVideo(null)}
        onSchedule={handleOpenSchedule}
      />
    </div>
  );
}
