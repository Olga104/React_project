import { FC } from "react";
import { Movie } from "../../types/Movie";
import "./MoviesCard.css"
import { formatRuntime } from "../../utils/format";
import IconStar from "../../../assets/svg/icon-star.svg?react"
import IconFavorite from "../../../assets/svg/icon-favorite.svg?react"
import IconFavoriteFill from "../../../assets/svg/icon-favorite-fill.svg?react"
import IconRefresh from "../../../assets/svg/icon-refresh.svg?react"
import { Button } from "../ui/Button/Button";

interface MoviesCardProps {
  movie: Movie;
  className?: string;
  variant?: "standard" | "compact";
  showRefreshButton?: boolean;
  showAboutButton?: boolean;
  isRefreshing?: boolean;
  isInFavorites?: boolean;
  onMovieClick: (movieId: number) => void;
  onTrailerClick?: () => void;
  onAboutClick?: () => void;
  onFavoriteClick?: () => void;
  onRefreshClick?: () => void;
}

export const MoviesCard: FC<MoviesCardProps> = ({
  movie,
  className = '',
  variant = 'standard',
  showRefreshButton = true,
  showAboutButton = true,
  isRefreshing = true,
  isInFavorites = false,
  onMovieClick,
  onTrailerClick,
  onAboutClick,
  onFavoriteClick,
  onRefreshClick,
}) => {

  const getRatingClass = (rating: number): string => {
    if (rating > 8) {
      return "movie-card__rating--yellow";
    } else if (rating >= 7) {
      return "movie-card__rating--green";
    } else if (rating >= 6) {
      return "movie-card__rating--gray";
    } else {
      return "movie-card__rating--red";
    }
  };

  const ratingClass = getRatingClass(movie.tmdbRating);


  if (variant === "compact") {
    return (
      <div
        className="movie-card-compact"
        onClick={() => onMovieClick(movie.id)}
      >
        <img
          className={`movie-card-compact__img ${className}`}
          src={movie.posterUrl || "/assets/image/no-poster-big.png"}
          alt={movie.title}
          loading="lazy"
        />
      </div>
    )
  }

  return (
    <div className="movie-card__wrapper">
      <div className="movie-card__info">
        <div className="movie-card__header">
          <div className={`movie-card__rating ${ratingClass}`}>
            <IconStar
              width={16}
              height={16}
            />
            {movie.tmdbRating?.toFixed(1)}
          </div>
          <div className="movie-card__meta">
            <span className="movie-card__year">
              {movie.releaseYear}
            </span>
            {movie.genres && (
              <span className="movie-card__genre">
                {movie.genres.slice(0, 2).join(", ")}
              </span>
            )}
            {movie.runtime && (
              <span className="movie-card__duration">
                {formatRuntime(movie.runtime)}
              </span>
            )}
          </div>
        </div>
        <h2 className="movie-card__title">
          {movie.title}
        </h2>
        <p className="movie-card__description">
          {movie.plot}
        </p>
        <div className="movie-card__actions">
          <Button
            className="movie-card__trailer"
            kind="primary"
            onClick={onTrailerClick}
            isDisabled={!movie.trailerUrl || isRefreshing}
          >
            Трейлер
          </Button>
          {showAboutButton && (
            <Button
              className="movie-card__about"
              kind="secondary"
              onClick={onAboutClick}
              isDisabled={isRefreshing}
            >
              О фильме
            </Button>
          )}
          <Button
            className="movie-card__favorite"
            onClick={onFavoriteClick}
            aria-label={isInFavorites ? "Удалить из избранного" : "Добавить в избранное"}
            isDisabled={isRefreshing}
            kind="secondary"
          >
            {isInFavorites ? (
              <IconFavoriteFill
                width={24}
                height={24}
              />
            ) : (
              <IconFavorite
                width={24}
                height={24}
              />
            )}

          </Button>
          {showRefreshButton && (
            <Button
              className="movie-card__refresh"
              onClick={onRefreshClick}
              aria-label="Обновить случайный фильм"
              kind="secondary"
              isDisabled={isRefreshing}
            >
              <IconRefresh width={24} height={24} />
            </Button>
          )}
        </div>
      </div>

      <div className="movie-card__poster">
        <img
          src={movie.posterUrl || "/assets/image/no-poster-big.png"}
          alt={movie.title}
          width={680}
          height={552}
        />
      </div>
    </div>
  )

}


