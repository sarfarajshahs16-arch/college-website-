import { useRef, useState } from 'react';
import { Upload, Trash2, Maximize2, X, Camera } from 'lucide-react';
import { GALLERY_SLOTS, type GallerySlot } from '../data/collegeData';
import type { StoredMediaRecord } from '../utils/campusMediaStore';

interface CampusGallerySectionProps {
  mediaMap: Record<string, StoredMediaRecord>;
  onUploadPhoto: (slotId: string, file: File) => void;
  onRemoveMedia: (slotId: string) => void;
}

export function CampusGallerySection({
  mediaMap,
  onUploadPhoto,
  onRemoveMedia,
}: CampusGallerySectionProps) {
  const [activeLightbox, setActiveLightbox] = useState<{
    slot: GallerySlot;
    record: StoredMediaRecord;
  } | null>(null);
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  return (
    <section id="campus" className="py-20 sm:py-28 bg-[#03060D] border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl pb-10">
          <p className="text-xs font-mono tracking-[0.2em] text-[#38BDF8]">
            03. CAMPUS PHOTOGRAPHS
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white text-balance">
            Authentic spaces of our Samarth Nagar campus
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#9FB0C8]">
            To respect authenticity, no unrelated stock campus photographs are shown here. Upload actual Vivekanand College photographs into any slot below—your images remain saved in your browser, and the Aerial Campus View powers the 3D Scene 2 holographic reconstruction.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_SLOTS.map((slot) => {
            const record = mediaMap[slot.id];
            const isHeroSlot = slot.id === 'aerial-hero';
            return (
              <figure
                key={slot.id}
                className="optic-panel rounded-xl overflow-hidden flex flex-col"
              >
                <div className="relative aspect-video blueprint-grid overflow-hidden group">
                  {record ? (
                    <>
                      <img
                        src={record.dataUrl}
                        alt={`${slot.title} — Vivekanand College, Chhatrapati Sambhajinagar`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <button
                          type="button"
                          onClick={() => setActiveLightbox({ slot, record })}
                          aria-label={`View full size ${slot.title}`}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#060B16]/90 text-white border border-white/25 rounded-md cursor-pointer"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>Inspect Photo</span>
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center px-6 text-center">
                      <Camera className="w-7 h-7 text-[#38BDF8]/70 mb-2.5" aria-hidden="true" />
                      <p className="font-mono text-[11px] tracking-[0.14em] text-[#BAE6FD]/90">
                        PLACEHOLDER SLOT
                      </p>
                      <p className="mt-1 text-xs text-[#9FB0C8]">
                        {slot.recommended}
                      </p>
                    </div>
                  )}
                </div>

                <figcaption className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-base font-semibold text-white">
                        {slot.title}
                      </h3>
                      {isHeroSlot && (
                        <span className="text-[11px] font-mono text-[#38BDF8] shrink-0">
                          Scene 2
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#9FB0C8]">
                      {slot.caption}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-3 border-t border-white/10">
                    <input
                      ref={(el) => {
                        inputRefs.current[slot.id] = el;
                      }}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) onUploadPhoto(slot.id, file);
                        e.target.value = '';
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => inputRefs.current[slot.id]?.click()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-white/10 hover:bg-[#2563EB] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>{record ? 'Replace Photo' : 'Upload Photo'}</span>
                    </button>

                    {record && (
                      <button
                        type="button"
                        onClick={() => onRemoveMedia(slot.id)}
                        aria-label={`Remove ${slot.title} photo`}
                        className="ml-auto inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#9FB0C8] hover:text-red-300 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    )}
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Dialog */}
      {activeLightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightbox.slot.title}
          className="fixed inset-0 z-50 bg-black/92 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActiveLightbox(null)}
        >
          <div
            className="relative max-w-5xl w-full optic-panel rounded-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <div>
                <h3 className="font-display text-base font-semibold text-white">
                  {activeLightbox.slot.title}
                </h3>
                <p className="text-xs text-[#9FB0C8]">{activeLightbox.record.fileName}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveLightbox(null)}
                aria-label="Close image preview"
                className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-white/15 text-white hover:border-[#38BDF8] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src={activeLightbox.record.dataUrl}
              alt={activeLightbox.slot.title}
              referrerPolicy="no-referrer"
              className="w-full max-h-[75vh] object-contain bg-black"
            />
          </div>
        </div>
      )}
    </section>
  );
}
