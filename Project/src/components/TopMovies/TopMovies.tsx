import { FC } from "react";
import { FetchMovieListResponse } from "../../types/Movie";
import { MoviesList } from "../MoviesList/MoviesList";
import "./TopMovies.css";

interface TopMoviesProps {
  topMovies?: FetchMovieListResponse;
  topError?: Error | null;
  onMovieClick: (movieId: number) => void;
}

export const TopMovies: FC<TopMoviesProps> = ({
  topMovies,
  topError,
  onMovieClick
}) => {
  if (topError) {
    console.error(topError);
  }

  return (
    <section className="movie-top">
      <h2 className="movie-top__title">Топ 10 фильмов</h2>

      {topError ? (
        <div className="movie-top__error">
          Не удалось загрузить топ фильмов
        </div>
      ) : (
        <MoviesList movies={topMovies} onMovieClick={onMovieClick} />
      )}
    </section>
  );
};