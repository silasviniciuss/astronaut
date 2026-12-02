import React, { useState, useEffect, useMemo } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Pause,
  Play,
  Users,
  Film,
  Clock,
} from 'lucide-react';
import { EventItem } from '../../types';
import { getEventPhotos, getEventVideos, ParsedVideo } from '../../utils/video';

interface EventMediaCarouselProps {
  event: EventItem;
  /** Global slide duration override in seconds; null = paused; 'default' = use event.slideIntervalSeconds */
  globalSlideSeconds: number | null | 'default';
  /** Pause photo slideshow while video modal is open */
  isVideoModalOpen: boolean;
  onOpenLightbox: (imgUrl: string) => void;
  onPlayVideo: (video: ParsedVideo, eventTitle: string) => void;
}

export const EventMediaCarousel: React.FC<EventMediaCarouselProps> = ({
  event,
  globalSlideSeconds,
  isVideoModalOpen,
  onOpenLightbox,
  onPlayVideo,
}) => {
  const photos = useMemo(() => getEventPhotos(event), [event]);
  const videos = useMemo(() => getEventVideos(event), [event]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [localPaused, setLocalPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const listener = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', listener);
    return () => mq.removeEventListener('change', listener);
  }, []);

  useEffect(() => {
    if (currentIndex >= photos.length) {
      setCurrentIndex(0);
    }
  }, [photos.length, currentIndex]);

  const effectiveSeconds =
    globalSlideSeconds === 'default'
      ? Math.max(2, event.slideIntervalSeconds || 4)
      : globalSlideSeconds;

  const isPlaying =
    photos.length > 1 &&
    effectiveSeconds !== null &&
    !localPaused &&
    !isHovered &&
    !isVideoModalOpen &&
    !prefersReducedMotion;

  useEffect(() => {
    if (!isPlaying || effectiveSeconds === null) return;

    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % photos.length);
    }, effectiveSeconds * 1000);

    return () => window.clearInterval(timer);
  }, [isPlaying, effectiveSeconds, photos.length]);

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  };

  const activePhoto = photos[currentIndex] || event.coverImage;

  return (
    <div className="space-y-3">
      {/* Main Smooth Crossfade Photo Slideshow */}
      <div
        className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-black/70 border border-white/10 group select-none"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {photos.map((photo, index) => {
          const isActive = index === currentIndex;
          return (
            <img
              key={`${event.id}-photo-${index}`}
              src={photo}
              alt={`${event.title} — foto ${index + 1} de ${photos.length}`}
              referrerPolicy="no-referrer"
              loading={index === 0 ? 'eager' : 'lazy'}
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out ${
                isActive
                  ? 'opacity-100 scale-100 z-[1]'
                  : 'opacity-0 scale-105 z-0 pointer-events-none'
              }`}
            />
          );
        })}

        {/* Subtle Dark Gradient Scrim for legibility */}
        <div className="absolute inset-0 z-[2] bg-gradient-to-t from-black/80 via-black/10 to-black/30 pointer-events-none" />

        {/* Top Bar Controls: Slide Counter + Pause/Play + Fullscreen Lightbox */}
        <div className="absolute top-3 left-3 right-3 z-[3] flex items-center justify-between gap-2">
          {photos.length > 1 ? (
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-white bg-black/65 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/15">
              <span>
                {currentIndex + 1} / {photos.length}
              </span>
              {effectiveSeconds !== null && (
                <>
                  <span className="text-white/40">·</span>
                  <span className="flex items-center gap-1 text-[#00F5D4]">
                    <Clock className="w-3 h-3" />
                    {effectiveSeconds}s
                  </span>
                </>
              )}
            </div>
          ) : (
            <span />
          )}

          <div className="flex items-center gap-1.5">
            {photos.length > 1 && effectiveSeconds !== null && (
              <button
                type="button"
                onClick={() => setLocalPaused((prev) => !prev)}
                className="p-2 rounded-lg bg-black/65 hover:bg-black text-white backdrop-blur-md border border-white/15 transition-colors cursor-pointer"
                aria-label={localPaused ? 'Retomar slideshow' : 'Pausar slideshow'}
                title={localPaused ? 'Retomar slideshow' : 'Pausar slideshow'}
              >
                {localPaused ? (
                  <Play className="w-3.5 h-3.5 text-[#00F5D4]" />
                ) : (
                  <Pause className="w-3.5 h-3.5" />
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => onOpenLightbox(activePhoto)}
              className="p-2 rounded-lg bg-black/65 hover:bg-black text-white backdrop-blur-md border border-white/15 transition-colors cursor-pointer"
              aria-label="Ver foto atual em tela cheia"
              title="Ampliar foto"
            >
              <Eye className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Previous / Next Navigation Arrows */}
        {photos.length > 1 && (
          <>
            <button
              type="button"
              onClick={goToPrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-[3] p-2 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/15 opacity-80 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 transition-opacity cursor-pointer"
              aria-label="Foto anterior"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-[3] p-2 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/15 opacity-80 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 transition-opacity cursor-pointer"
              aria-label="Próxima foto"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}

        {/* Bottom Info & Slide Progress Indicators */}
        <div className="absolute bottom-3 left-3 right-3 z-[3] flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2">
            {event.attendance ? (
              <div className="flex items-center gap-1.5 text-xs font-semibold text-white bg-black/65 px-2.5 py-1 rounded-lg backdrop-blur-md border border-white/10">
                <Users className="w-3.5 h-3.5 text-[#00F5D4]" />
                <span>Público: {event.attendance}</span>
              </div>
            ) : (
              <span />
            )}
          </div>

          {photos.length > 1 && (
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Fotos do evento">
              {photos.map((_, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Ir para foto ${idx + 1}`}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                      isActive
                        ? 'flex-[2] bg-[#00F5D4]'
                        : 'flex-1 bg-white/30 hover:bg-white/60'
                    }`}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Video Thumbnails Strip (click to open Autoplay Video Modal) */}
      {videos.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <Film className="w-3.5 h-3.5 text-[#FF008C]" />
              <span>
                {videos.length > 1 ? `Vídeos do Evento (${videos.length})` : 'Vídeo do Evento'}
              </span>
            </p>
            <span className="text-[11px] text-slate-400">Clique para reproduzir</span>
          </div>

          <div
            className={`grid gap-2.5 ${
              videos.length > 1 ? 'grid-cols-2' : 'grid-cols-1'
            }`}
          >
            {videos.map((vid, idx) => (
              <button
                key={`${event.id}-vid-${idx}`}
                type="button"
                onClick={() => onPlayVideo(vid, event.title)}
                className="group/vid relative flex items-center gap-3 p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-[#FF008C]/50 transition-all text-left cursor-pointer overflow-hidden"
              >
                {/* Video Thumbnail with Play Overlay */}
                <div className="relative w-28 sm:w-32 aspect-video rounded-lg overflow-hidden bg-black/80 shrink-0 border border-white/10">
                  <img
                    src={vid.thumbnailUrl || event.coverImage}
                    alt={`Thumbnail: ${vid.title}`}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (img.src !== event.coverImage) {
                        img.src = event.coverImage;
                      }
                    }}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover/vid:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/35 group-hover/vid:bg-black/20 transition-colors flex items-center justify-center">
                    <span className="w-9 h-9 rounded-full bg-[#FF008C] text-white flex items-center justify-center shadow-lg shadow-[#FF008C]/40 transition-transform duration-300 group-hover/vid:scale-110">
                      <Play className="w-4 h-4 fill-white ml-0.5" />
                    </span>
                  </div>
                </div>

                {/* Video Meta */}
                <div className="min-w-0 flex-1 pr-1">
                  <p className="text-xs font-bold text-white line-clamp-2 group-hover/vid:text-[#00F5D4] transition-colors">
                    {vid.title}
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-[#FF008C] flex items-center gap-1">
                    <Play className="w-3 h-3 fill-current" />
                    <span>Assistir agora</span>
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
