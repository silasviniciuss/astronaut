import React, { useEffect, useRef } from 'react';
import { X, Film } from 'lucide-react';
import { ParsedVideo } from '../../utils/video';

interface EventVideoModalProps {
  video: ParsedVideo | null;
  eventTitle?: string;
  onClose: () => void;
}

export const EventVideoModal: React.FC<EventVideoModalProps> = ({
  video,
  eventTitle,
  onClose,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (!video) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [video, onClose]);

  useEffect(() => {
    if (!video || video.provider !== 'direct') return;
    const el = videoRef.current;
    if (!el) return;

    el.currentTime = 0;
    const playPromise = el.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Fallback if browser policy blocks unmuted autoplay
        el.muted = true;
        el.play().catch(() => {});
      });
    }
  }, [video]);

  if (!video) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/92 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl rounded-2xl overflow-hidden bg-[#07091A] border border-white/15 shadow-2xl shadow-black/80"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10 bg-[#050611]/90">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-lg bg-[#FF008C]/15 text-[#FF008C] flex items-center justify-center shrink-0">
              <Film className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-bold text-white truncate">{video.title}</p>
              {eventTitle && (
                <p className="text-xs text-slate-400 truncate">{eventTitle}</p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-slate-200 hover:text-white transition-colors cursor-pointer shrink-0"
            aria-label="Fechar vídeo"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 16:9 Autoplay Video Viewport */}
        <div className="relative w-full aspect-video bg-black">
          {video.provider === 'direct' ? (
            <video
              ref={videoRef}
              key={video.autoplayUrl}
              src={video.autoplayUrl}
              poster={video.thumbnailUrl}
              autoPlay
              controls
              playsInline
              className="w-full h-full object-contain bg-black"
            />
          ) : (
            <iframe
              key={video.autoplayUrl}
              src={video.autoplayUrl}
              title={video.title}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
              allowFullScreen
            />
          )}
        </div>
      </div>
    </div>
  );
};
