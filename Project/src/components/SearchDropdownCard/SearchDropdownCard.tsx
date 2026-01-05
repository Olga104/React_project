import { FC } from "react";
import { Movie } from "../../types/Movie";
import "./SearchDropdownCard.css";
import { formatRuntime } from "../../utils/format";
import IconStar from "../../../assets/svg/icon-star.svg?react"

interface SearchDropdownCardProps {
  movie: Movie;
  onClick: (movie: Movie) => void;
  onClose?: () => void;
}

export const SearchDropdownCard: FC<SearchDropdownCardProps> = ({
  movie,
  onClick,
  onClose,
}) => {
  const handleClick = () => {
    onClick(movie);
    onClose?.();
  };

  const posterSrc = movie.posterUrl || "../../../assets/image/no-poster.png";

  const getRatingClass = (rating: number): string => {
    if (rating > 8) {
      return "search-dropdown-card__rating--yellow";
    } else if (rating >= 7) {
      return "search-dropdown-card__rating--green";
    } else if (rating >= 6) {
      return "search-dropdown-card__rating--gray";
    } else {
      return "search-dropdown-card__rating--red";
    }
  };

  const ratingClass = getRatingClass(movie.tmdbRating);

  return (
    <div className="search-dropdown-card" onClick={handleClick}>
      <div className="search-dropdown-card__content">
        <img
          className="search-dropdown-card__img"
          src={posterSrc}
          alt="Постер фильма"
          width={40}
          height={52}
        />
        <div className="search-dropdown-card__inner">
          <div className="search-dropdown-card__top">
            <span className={`search-dropdown-card__rating ${ratingClass}`}>
              <IconStar
                width={10}
                height={10}
              />
              {movie.tmdbRating.toFixed(1)}
            </span>
            <span className="search-dropdown-card__year">{movie.releaseYear}</span>
            {movie.genres && movie.genres.length > 0 && (
              <span className="search-dropdown-card__genres">
                {movie.genres.slice(0, 2).join(", ")}
              </span>
            )}
            {movie.runtime && (
              <div className="search-dropdown-card__duration">
                {formatRuntime(movie.runtime)}
              </div>
            )}
          </div>
          <span className="search-dropdown-card__title">{movie.title}</span>
        </div>
      </div>
    </div >
  );
};