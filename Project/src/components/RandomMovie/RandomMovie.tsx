import { FC } from "react";
import { Button } from "../../components/ui/Button/Button";
import { Movie } from "../../types/Movie";
import "./RandomMovie.css";
import { MoviesCard } from "../MoviesCard/MoviesCard";
import { useRefresh } from "../../hooks/useRefresh";
import { useFavoriteActions } from "../../hooks/useFavoriteActions";

interface RandomMovieProps {
  randomMovie?: Movie;
  randomError?: Error | null;
  onRefetchRandomMovie: () => void;
  onTrailerClick: () => void;
  onAboutClick: () => void;
  onFavoriteClick: () => void;
}

export const RandomMovie: FC<RandomMovieProps> = ({
  randomMovie,
  randomError,
  onRefetchRandomMovie,
  onTrailerClick,
  onAboutClick,
  onFavoriteClick,
}) => {
  const { isRefreshing, startRefresh } = useRefresh();
  const { isMovieInFavorites, isFavoriteLoading } = useFavoriteActions(randomMovie);
  const handleRefresh = () => {
    startRefresh(onRefetchRandomMovie);
  };

  if (randomError) {
    return (
      <section className="movie-random">
        <div className="movie-random__error">
          Не удалось загрузить случайный фильм
          <Button
            className="movie-random__btn-refresh"
            kind="secondary"
            type="button"
            onClick={handleRefresh}>
            Попробовать снова
          </Button>
        </div>
      </section>
    );
  }

  if (!randomMovie) {
    return null;
  }

  return (
    <section className={`movie-random ${isRefreshing ? 'movie-random--refreshing' : ''}`}>
      <MoviesCard
        movie={randomMovie}
        variant="standard"
        isRefreshing={isRefreshing || isFavoriteLoading}
        isInFavorites={isMovieInFavorites}
        onMovieClick={() => { }}
        onTrailerClick={onTrailerClick}
        onAboutClick={onAboutClick}
        onFavoriteClick={onFavoriteClick}
        onRefreshClick={handleRefresh} />
    </section>
  );
};