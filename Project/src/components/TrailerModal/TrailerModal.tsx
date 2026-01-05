import { FC } from "react";
import { Modal } from "../../components/ui/Modal/Modal";
import { Movie } from "../../types/Movie";
import { getTrailerEmbedUrl, isVideoFile, isYouTubeVideo } from "../../utils/youtube";
import "./TrailerModal.css";

interface TrailerModalProps {
  movie: Movie;
  onClose: () => void;
}

export const TrailerModal: FC<TrailerModalProps> = ({ movie, onClose }) => {

  if (!movie.trailerUrl) {
    return null;
  }

  const trailerEmbedUrl = getTrailerEmbedUrl(movie.trailerUrl);
  const isYouTube = movie.trailerUrl ? isYouTubeVideo(movie.trailerUrl) : false;
  const isLocalVideo = movie.trailerUrl ? isVideoFile(movie.trailerUrl) : false;

  return (
    <Modal className="trailer-content" classNameModal="trailer" onClose={onClose}>
      <div className="trailer-modal">
        <div className="trailer-modal__video">
          {isYouTube ? (
            <iframe
              src={trailerEmbedUrl}
              title={`Трейлер ${movie.title}`}
              width="100%"
              height="100%"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            />
          ) : isLocalVideo ? (
            <video
              controls
              autoPlay
              width="100%"
              height="100%"
            >
              <source src={movie.trailerUrl} type="video/mp4" />
              Ваш браузер не поддерживает видео тег.
            </video>
          ) : (
            <div className="trailer-modal__unsupported">
              Формат трейлера не поддерживается
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};