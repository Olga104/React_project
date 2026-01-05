export function getYoutubeEmbedUrl(url: string): string {
  const match = url.match(/(?:\?v=|\/embed\/|\.be\/)([\w\-]{11})/);
  const videoId = match?.[1];
  return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&showinfo=0&modestbranding=1` : '';
}

export function getYoutubeVideoId(url: string): string {
  const match = url.match(/(?:\?v=|\/embed\/|\.be\/)([\w\-]{11})/);
  return match?.[1] || '';
}

export const isYouTubeVideo = (url: string): boolean => {
  return url.includes('youtube.com') || url.includes('youtu.be');
};

export const isVideoFile = (url: string): boolean => {
  const videoExtensions = ['.mp4', '.webm', '.ogg', '.mov', '.avi'];
  return videoExtensions.some(ext => url.toLowerCase().includes(ext));
};

export const getTrailerEmbedUrl = (trailerUrl: string): string => {
  if (!trailerUrl) return '';

  if (isYouTubeVideo(trailerUrl)) {
    return getYoutubeEmbedUrl(trailerUrl);
  }

  return trailerUrl;
};