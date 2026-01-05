import { useMutation } from "@tanstack/react-query";
import { fetchAddFavoritesMovie, fetchRemoveFavorites } from "../api/FavoritesMovieApi";
import { queryClient } from "../api/queryClient";
import { useUser } from "../contexts/UserContext";

export const useFavorites = () => {
  const { user } = useUser();

  const addFavoriteMutation = useMutation({
    mutationFn: fetchAddFavoritesMovie,
    onSuccess: (userData) => {
      queryClient.setQueryData(['user', 'me'], userData);
      queryClient.invalidateQueries({ queryKey: ['favorites'] });
      queryClient.invalidateQueries({ queryKey: ['user', 'me'] });
    },
    onError: (error) => {
      console.error('Error adding to favorites:', error);
    },
  });

  const removeFavoriteMutation = useMutation({
    mutationFn: fetchRemoveFavorites,
    onSuccess: (userData) => {
      queryClient.setQueryData(['user', 'me'], userData);
      queryClient.invalidateQueries({ queryKey: ['favorites'] });
      queryClient.invalidateQueries({ queryKey: ['user', 'me'] });
    },
    onError: (error) => {
      console.error('Error removing from favorites:', error);
    },
  });

  const isFavoriteLoading = addFavoriteMutation.isPending || removeFavoriteMutation.isPending;

  const isMovieInFavorites = (movieId: number): boolean => {
    if (!user?.favorites) return false;
    return user.favorites.some(favId => favId === movieId.toString());
  };

  const addFavorite = (data: { id: number }) => {
    addFavoriteMutation.mutate(data);
  };

  const removeFavorite = (data: { id: number }) => {
    removeFavoriteMutation.mutate(data);
  };

  return {
    addFavorite,
    removeFavorite,
    isFavoriteLoading,
    isMovieInFavorites,
  };
};