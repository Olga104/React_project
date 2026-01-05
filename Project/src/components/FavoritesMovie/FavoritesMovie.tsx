import { useNavigate } from "react-router-dom";
import { fetchFavoritesMovie, fetchRemoveFavorites } from "../../api/FavoritesMovieApi";
import { Loader } from "../ui/Loader/Loader";
import "./FavoritesMovie.css";
import { queryClient } from "../../api/queryClient";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Movie, FetchMovieListResponse } from "../../types/Movie";
import { MoviesCard } from "../MoviesCard/MoviesCard";
import IconClose from "../../../assets/svg/icon-close.svg?react"

const FavoritesMovie = () => {
  const navigate = useNavigate();

  const { data, isLoading } = useQuery<FetchMovieListResponse>({
    queryKey: ['favorites'],
    queryFn: fetchFavoritesMovie,
    retry: false,
  });

  const favoriteMovies: Movie[] = data?.list || [];

  const removeFavoriteMutation = useMutation({
    mutationFn: fetchRemoveFavorites,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['favorites'] });
    },
  });

  const removeFromFavorites = async (movieId: number, e: React.MouseEvent) => {
    e.stopPropagation();

    removeFavoriteMutation.mutate({ id: movieId });
  };

  const goToMovie = (movieId: number) => {
    navigate(`/movie/${movieId}`);
  };

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="favorites">
      {favoriteMovies.length === 0 ? (
        <p className="favorites__empty">Фильмы в избранном отсутствуют</p>

      ) : (
        <ul className="favorites__list">
          {favoriteMovies.map(movie => (
            <li
              key={movie.id}
              className="favorites__item"
            >
              <MoviesCard
                movie={movie}
                onMovieClick={() => goToMovie(movie.id)}
                variant="compact" />

              <button
                className="favorites__remove-btn"
                onClick={(e) => removeFromFavorites(movie.id, e)}
                aria-label="Удалить из избранного"
                disabled={removeFavoriteMutation.isPending}
              >
                <IconClose
                  width={13}
                  height={13} />
              </button>
            </li>
          ))}
        </ul>)}
    </div>
  );
};

export default FavoritesMovie;