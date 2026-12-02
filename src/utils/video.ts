import { EventItem, EventVideo } from '../types';

export type VideoProvider = 'youtube' | 'vimeo' | 'direct';

export interface ParsedVideo {
  provider: VideoProvider;
  originalUrl: string;
  autoplayUrl: string;
  thumbnailUrl?: string;
  title: string;
}

export function extractYouTubeId(url: string): string | null {
  try {
    const trimmed = url.trim();
    const match = trimmed.match(
      /(?:youtube\.com\/(?:watch\?.*v=|embed\/|shorts\/|live\/|v\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/i
    );
    return match ? match[1] : null;
  } catch {
    return null;
  }
}

export function extractVimeoId(url: string): string | null {
  try {
    const trimmed = url.trim();
    const match = trimmed.match(/vimeo\.com\/(?:video\/|channels\/[^/]+\/|groups\/[^/]+\/videos\/)?(\d+)/i);
    return match ? match[1] : null;
  } catch {
    return null;
  }
}

export function isDirectVideoUrl(url: string): boolean {
  return /\.(mp4|webm|ogg|mov|m4v)(\?.*)?$/i.test(url.trim());
}

export function parseVideoSource(video: EventVideo, fallbackTitle: string, fallbackThumb?: string): ParsedVideo {
  const cleanUrl = video.url.trim();
  const title = video.title?.trim() || fallbackTitle;

  const ytId = extractYouTubeId(cleanUrl);
  if (ytId) {
    return {
      provider: 'youtube',
      originalUrl: cleanUrl,
      autoplayUrl: `https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`,
      thumbnailUrl: video.thumbnail?.trim() || `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`,
      title,
    };
  }

  const vimeoId = extractVimeoId(cleanUrl);
  if (vimeoId) {
    return {
      provider: 'vimeo',
      originalUrl: cleanUrl,
      autoplayUrl: `https://player.vimeo.com/video/${vimeoId}?autoplay=1&title=0&byline=0&portrait=0`,
      thumbnailUrl: video.thumbnail?.trim() || fallbackThumb,
      title,
    };
  }

  return {
    provider: 'direct',
    originalUrl: cleanUrl,
    autoplayUrl: cleanUrl,
    thumbnailUrl: video.thumbnail?.trim() || fallbackThumb,
    title,
  };
}

export function getEventVideos(evt: EventItem): ParsedVideo[] {
  const collected: EventVideo[] = [];

  if (evt.videoItems && evt.videoItems.length > 0) {
    for (const item of evt.videoItems) {
      if (item.url && item.url.trim()) {
        collected.push(item);
      }
    }
  }

  if (evt.videos && evt.videos.length > 0) {
    for (const rawUrl of evt.videos) {
      const trimmed = rawUrl.trim();
      if (trimmed && !collected.some((v) => v.url.trim() === trimmed)) {
        collected.push({ url: trimmed });
      }
    }
  }

  return collected.map((video, index) =>
    parseVideoSource(
      video,
      video.title || (collected.length > 1 ? `Aftermovie ${index + 1} — ${evt.title}` : `Vídeo Oficial — ${evt.title}`),
      evt.coverImage
    )
  );
}

export function getEventPhotos(evt: EventItem): string[] {
  const unique: string[] = [];
  const pushUnique = (img?: string) => {
    const clean = img?.trim();
    if (clean && !unique.includes(clean)) {
      unique.push(clean);
    }
  };

  pushUnique(evt.coverImage);
  if (Array.isArray(evt.gallery)) {
    for (const img of evt.gallery) {
      pushUnique(img);
    }
  }

  return unique;
}
