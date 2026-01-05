import { FC } from "react";
import { FetchMovieListResponse } from "../../types/Movie";
import { MoviesCard } from "../MoviesCard/MoviesCard";
import "./MoviesList.css";

export interface MovieListProps {
  movies?: FetchMovieListResponse;
  onMovieClick: (movieId: number) => void;
}

export const MoviesList: FC<MovieListProps> = ({
  movies,
  onMovieClick
}) => {
  return (
    <ul className="movie-list">
      {movies?.list?.slice(0, 10).map((movie, index) => (
        <li
          key={`${movie.id}`}
          className="movie-list__item"
        >
          <div className="movie-list__number">{index + 1}</div>
          <MoviesCard movie={movie} onMovieClick={onMovieClick} variant="compact" />
        </li>
      ))}
    </ul>
  )
}

