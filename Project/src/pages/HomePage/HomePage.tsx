import { FC } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchRandomMovie, fetchTopMovies } from "../../api/MovieApi";
import { useUser } from "../../contexts/UserContext";
import { AuthForm } from "../../components/AuthForm/AuthForm";
import { Loader } from "../../components/ui/Loader/Loader";
import { RandomMovie } from "../../components/RandomMovie/RandomMovie";
import { TopMovies } from "../../components/TopMovies/TopMovies";
import { TrailerModal } from "../../components/TrailerModal/TrailerModal";
import "./HomePage.css";
import { useAuthModal } from "../../hooks/useAuthModal";
import { useTrailerModal } from "../../hooks/useTrailerModal";
import { useFavoriteActions } from "../../hooks/useFavoriteActions";

export const HomePage: FC = () => {
  const navigate = useNavigate();
  const { user } = useUser();
  const { showAuthModal, closeAuthModal, handleLoginSuccess, openAuthModal } = useAuthModal();
  const { showTrailerModal, openTrailerModal, closeTrailerModal } = useTrailerModal();

  const {
    data: randomMovie,
    isLoading: isRandomLoading,
    refetch: refetchRandomMovie,
    error: randomError
  } = useQuery({
    queryKey: ['randomMovie'],
    queryFn: fetchRandomMovie,
    retry: false,
  });

  const { handleFavoriteClick } = useFavoriteActions(randomMovie);

  const {
    data: topMovies,
    isLoading: isTopLoading,
    error: topError
  } = useQuery({
    queryKey: ['topMovies'],
    queryFn: fetchTopMovies,
    retry: false,
  });

  const handleFavoriteClickWithAuth = () => {
    if (!user) {
      openAuthModal();
      return;
    }
    handleFavoriteClick(user);
  };

  if (isRandomLoading || isTopLoading) {
    return <Loader />;
  }

  return (
    <div className="home-page">
      <RandomMovie
        randomMovie={randomMovie}
        randomError={randomError}
        onRefetchRandomMovie={refetchRandomMovie}
        onTrailerClick={openTrailerModal}
        onFavoriteClick={handleFavoriteClickWithAuth}
        onAboutClick={() => randomMovie && navigate(`/movie/${randomMovie.id}`)}
      />

      <TopMovies
        topMovies={topMovies}
        topError={topError}
        onMovieClick={(movieId) => navigate(`/movie/${movieId}`)}
      />

      {showAuthModal && (
        <AuthForm
          onClose={closeAuthModal}
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      {showTrailerModal && randomMovie?.trailerUrl && (
        <TrailerModal
          movie={randomMovie}
          onClose={closeTrailerModal}
        />
      )}
    </div>
  );
};

export default HomePage;