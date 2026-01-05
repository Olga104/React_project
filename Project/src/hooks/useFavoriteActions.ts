import { useFavorites } from "./useFavorites";
import { useAuthModal } from "./useAuthModal";
import { Movie } from "../types/Movie";

export const useFavoriteActions = (movie?: Movie) => {
  const { addFavorite, removeFavorite, isFavoriteLoading, isMovieInFavorites } = useFavorites();
  const { openAuthModal } = useAuthModal();

  const handleFavoriteClick = (user: any) => {
    if (!user) {
      openAuthModal(() => {
        if (movie) {
          addFavorite({ id: movie.id });
        }
      });
      return;
    }

    if (movie) {
      if (isMovieInFavorites(movie.id)) {
        removeFavorite({ id: movie.id });
      } else {
        addFavorite({ id: movie.id });
      }
    }
  };

  const currentIsMovieInFavorites = movie ? isMovieInFavorites(movie.id) : false;

  return {
    handleFavoriteClick,
    isMovieInFavorites: currentIsMovieInFavorites,
    isFavoriteLoading,
  };
};