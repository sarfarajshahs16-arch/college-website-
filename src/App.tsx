import { useCallback, useEffect, useState } from 'react';
import { CinematicIntro } from './components/CinematicIntro';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HistorySection } from './components/HistorySection';
import { AcademicsSection } from './components/AcademicsSection';
import { CampusGallerySection } from './components/CampusGallerySection';
import { FacilitiesAndEventsSection } from './components/FacilitiesAndEventsSection';
import { AdmissionsSection } from './components/AdmissionsSection';
import { ContactAndFooter } from './components/ContactAndFooter';
import {
  deleteCampusMedia,
  loadAllCampusMedia,
  readFileAsDataUrl,
  saveCampusMedia,
  type StoredMediaRecord,
} from './utils/campusMediaStore';
import { shouldAutostart } from './utils/introTimeline';

const DRONE_VIDEO_SLOT = 'drone-video';

export function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return !shouldAutostart(window.location.search);
  });
  const [mediaMap, setMediaMap] = useState<Record<string, StoredMediaRecord>>({});

  useEffect(() => {
    let active = true;
    void loadAllCampusMedia().then((records) => {
      if (active) setMediaMap(records);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleUploadPhoto = useCallback(async (slotId: string, file: File) => {
    if (!file.type.startsWith('image/')) return;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      const record: StoredMediaRecord = {
        slotId,
        mimeType: file.type,
        fileName: file.name,
        dataUrl,
        updatedAt: Date.now(),
      };
      setMediaMap((prev) => ({ ...prev, [slotId]: record }));
      await saveCampusMedia(record);
    } catch {
      // ignore failed read
    }
  }, []);

  const handleUploadDroneVideo = useCallback(async (file: File) => {
    if (!file.type.startsWith('video/')) return;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      const record: StoredMediaRecord = {
        slotId: DRONE_VIDEO_SLOT,
        mimeType: file.type,
        fileName: file.name,
        dataUrl,
        updatedAt: Date.now(),
      };
      setMediaMap((prev) => ({ ...prev, [DRONE_VIDEO_SLOT]: record }));
      await saveCampusMedia(record);
    } catch {
      // ignore failed read
    }
  }, []);

  const handleRemoveMedia = useCallback(async (slotId: string) => {
    setMediaMap((prev) => {
      const next = { ...prev };
      delete next[slotId];
      return next;
    });
    await deleteCampusMedia(slotId);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setShowIntro(true);
  }, []);

  const aerialPhoto = mediaMap['aerial-hero'] || null;
  const droneVideo = mediaMap[DRONE_VIDEO_SLOT] || null;

  return (
    <div
      data-app-view={showIntro ? 'intro' : 'website'}
      className="min-h-screen bg-[#03060D] text-[#EEF4FF]"
    >
      {/* Scene 1–4 Continuous 3D Holographic Intro */}
      {showIntro && (
        <CinematicIntro
          campusPhotoUrl={aerialPhoto?.dataUrl || null}
          onComplete={() => setShowIntro(false)}
          onUploadPhoto={(file) => void handleUploadPhoto('aerial-hero', file)}
        />
      )}

      {/* Scene 5 Main College Website (mounted right beneath for seamless zoom handoff) */}
      <div className={showIntro ? 'pointer-events-none select-none' : ''}>
        <Navbar />
        <main>
          <HeroSection
            aerialPhoto={aerialPhoto}
            droneVideo={droneVideo}
            onReplayIntro={handleReplayIntro}
            onUploadPhoto={(slotId, file) => void handleUploadPhoto(slotId, file)}
            onUploadDroneVideo={(file) => void handleUploadDroneVideo(file)}
          />
          <HistorySection />
          <AcademicsSection />
          <CampusGallerySection
            mediaMap={mediaMap}
            onUploadPhoto={(slotId, file) => void handleUploadPhoto(slotId, file)}
            onRemoveMedia={(slotId) => void handleRemoveMedia(slotId)}
          />
          <FacilitiesAndEventsSection />
          <AdmissionsSection />
        </main>
        <ContactAndFooter onReplayIntro={handleReplayIntro} />
      </div>
    </div>
  );
}

export default App;
