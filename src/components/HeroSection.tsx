import { useRef } from 'react';
import { Play, Upload, Video, ArrowDownRight } from 'lucide-react';
import { COLLEGE_INFO, KEY_METRICS } from '../data/collegeData';
import type { StoredMediaRecord } from '../utils/campusMediaStore';

interface HeroSectionProps {
  aerialPhoto: StoredMediaRecord | null;
  droneVideo: StoredMediaRecord | null;
  onReplayIntro: () => void;
  onUploadPhoto: (slotId: string, file: File) => void;
  onUploadDroneVideo: (file: File) => void;
}

export function HeroSection({
  aerialPhoto,
  droneVideo,
  onReplayIntro,
  onUploadPhoto,
  onUploadDroneVideo,
}: HeroSectionProps) {
  const photoInputRef = useRef<HTMLInputElement | null>(null);
  const videoInputRef = useRef<HTMLInputElement | null>(null);

  return (
    <section id="top" className="relative pt-16 bg-[#03060D] overflow-hidden">
      {/* Full-viewport aerial drone footage / photo stage */}
      <div className="relative min-h-[min(86vh,820px)] w-full flex flex-col justify-end overflow-hidden border-b border-white/10">
        {droneVideo ? (
          <video
            src={droneVideo.dataUrl}
            autoPlay
            muted
            loop
            playsInline
            aria-label="Aerial drone footage of Vivekanand College campus"
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : aerialPhoto ? (
          <img
            src={aerialPhoto.dataUrl}
            alt="Actual aerial view of Vivekanand College, Chhatrapati Sambhajinagar"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover hero-ken-burns"
          />
        ) : (
          /* Clearly marked architectural blueprint placeholder awaiting real campus photo/footage */
          <div className="absolute inset-0 blueprint-grid flex items-center justify-center overflow-hidden">
            <svg
              viewBox="0 0 1200 640"
              className="w-full h-full max-w-6xl opacity-55"
              aria-hidden="true"
            >
              <g stroke="rgba(186,230,253,0.38)" strokeWidth="1.2" fill="none">
                <rect x="200" y="90" width="800" height="410" />
                <rect x="228" y="118" width="744" height="354" strokeDasharray="8 6" stroke="rgba(56,189,248,0.35)" />
                <rect x="275" y="150" width="265" height="90" fill="rgba(37,99,235,0.18)" />
                <rect x="660" y="150" width="265" height="90" fill="rgba(37,99,235,0.18)" />
                <rect x="275" y="255" width="90" height="175" fill="rgba(56,189,248,0.14)" />
                <rect x="835" y="255" width="90" height="175" fill="rgba(56,189,248,0.14)" />
                <rect x="440" y="340" width="320" height="90" fill="rgba(14,165,233,0.1)" />
                <circle cx="600" cy="240" r="92" stroke="rgba(56,189,248,0.45)" />
                <circle cx="600" cy="240" r="46" stroke="rgba(255,255,255,0.45)" />
                <line x1="600" y1="60" x2="600" y2="520" stroke="rgba(56,189,248,0.16)" />
                <line x1="160" y1="240" x2="1040" y2="240" stroke="rgba(56,189,248,0.16)" />
              </g>
            </svg>
            <div className="absolute top-10 right-6 sm:right-12 hidden sm:block text-right font-mono text-[11px] tracking-[0.16em] text-[#BAE6FD]/70">
              <p>AWAITING ACTUAL DRONE FOOTAGE / PHOTO</p>
              <p className="mt-1 text-[#9FB0C8]/75">{COLLEGE_INFO.coordinates.display}</p>
            </div>
          </div>
        )}

        {/* Measured contrast scrim for 4.5:1 legibility */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#03060D] via-[#03060D]/68 to-[#03060D]/32 pointer-events-none"
          aria-hidden="true"
        />

        {/* Hidden file inputs for seamless actual campus media upload */}
        <input
          ref={photoInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onUploadPhoto('aerial-hero', file);
            e.target.value = '';
          }}
        />
        <input
          ref={videoInputRef}
          type="file"
          accept="video/mp4,video/webm,video/quicktime"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onUploadDroneVideo(file);
            e.target.value = '';
          }}
        />

        {/* Main Hero Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 pt-20 pb-12 sm:pt-24 sm:pb-18">
          <div className="max-w-3xl">
            <p className="font-mono text-xs tracking-[0.2em] text-[#BAE6FD] mb-4">
              EST. {COLLEGE_INFO.established} · SAMARTH NAGAR, {COLLEGE_INFO.city.toUpperCase()}
            </p>
            <h1 className="font-display text-[clamp(2.4rem,5.2vw,4.5rem)] font-semibold leading-[1.06] tracking-tight text-white text-balance">
              Vivekanand College
            </h1>
            <p className="mt-3 font-display text-lg sm:text-2xl font-medium text-[#CBD5E1] text-balance">
              {COLLEGE_INFO.fullName}
            </p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#9FB0C8]">
              {COLLEGE_INFO.vision} Affiliated with {COLLEGE_INFO.affiliation} and serving generations of scholars across Marathwada for over five decades.
            </p>
          </div>

          {/* Primary CTA + Secondary Media/Intro Actions (single balanced desktop row) */}
          <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href="#academics"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#03060D] bg-white hover:bg-[#BAE6FD] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore Academics</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={onReplayIntro}
              className="optic-panel inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white hover:border-[#38BDF8]/50 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Replay 3D Intro</span>
            </button>

            <button
              type="button"
              onClick={() => photoInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-3.5 py-3 text-sm font-medium text-[#BAE6FD] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              <span>{aerialPhoto ? 'Replace Campus Photo' : 'Upload Campus Photo'}</span>
            </button>

            <button
              type="button"
              onClick={() => videoInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-3.5 py-3 text-sm font-medium text-[#9FB0C8] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Video className="w-4 h-4" />
              <span>{droneVideo ? 'Replace Drone Video' : 'Add Drone Video'}</span>
            </button>
          </div>

          {!aerialPhoto && !droneVideo && (
            <p className="mt-6 text-xs text-[#9FB0C8]/90 max-w-3xl">
              Placeholder blueprint shown above until you upload an actual aerial photograph or drone video of Vivekanand College. Your upload is stored locally in this browser and powers Scene 2&apos;s holographic particle reconstruction.
            </p>
          )}
        </div>
      </div>

      {/* Full-width 4-Column Institutional Metrics Strip */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10 border-b border-white/10">
          {KEY_METRICS.map((metric) => (
            <div key={metric.label} className="py-7 sm:py-9 lg:px-6 first:lg:pl-0 last:lg:pr-0">
              <div className="font-display text-3xl sm:text-4xl font-semibold text-white tabular-nums tracking-tight">
                {metric.value}
              </div>
              <div className="mt-1.5 text-sm font-medium text-[#E2EFFF]">
                {metric.label}
              </div>
              <div className="mt-1 text-xs text-[#9FB0C8]">
                {metric.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
