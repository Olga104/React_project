import { useQuery } from "@tanstack/react-query";
import { MoviesCard } from "../../components/MoviesCard/MoviesCard";
import { useParams } from "react-router-dom";
import { queryClient } from "../../api/queryClient";
import { Loader } from "../../components/ui/Loader/Loader";
import { fetchMovie } from "../../api/MovieApi";
import { AuthForm } from "../../components/AuthForm/AuthForm";
import { TrailerModal } from "../../components/TrailerModal/TrailerModal";
import { useUser } from "../../contexts/UserContext";
import { useAuthModal } from "../../hooks/useAuthModal";
import { useTrailerModal } from "../../hooks/useTrailerModal";
import { useFavoriteActions } from "../../hooks/useFavoriteActions";
import { getFullLanguageName } from "../../utils/languageNames";
import "./MoviePage.css"
import { formatCurrency } from "../../utils/format";

const MoviePage = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useUser();
  const { showAuthModal, closeAuthModal, handleLoginSuccess, openAuthModal } = useAuthModal();
  const { showTrailerModal, openTrailerModal, closeTrailerModal } = useTrailerModal();

  const { data: movie, isLoading, error } = useQuery({
    queryKey: ['movie', id],
    queryFn: () => fetchMovie(Number(id)),
  }, queryClient)

  const { handleFavoriteClick, isMovieInFavorites, isFavoriteLoading } = useFavoriteActions(movie);

  const handleFavoriteClickWithAuth = () => {
    if (!user) {
      openAuthModal();
      return;
    }
    handleFavoriteClick(user);
  };

  if (isLoading) {
    return <Loader />;
  }

  if (error || !movie) {
    return (
      <div className="movie-page__error">
        Не удалось загрузить информацию о фильме
      </div>
    );
  }

  return (
    <>
      <section className="movie-info">
        <MoviesCard
          movie={movie}
          variant="standard"
          showAboutButton={false}
          showRefreshButton={false}
          onMovieClick={() => { }}
          onTrailerClick={openTrailerModal}
          onFavoriteClick={handleFavoriteClickWithAuth}
          isRefreshing={isFavoriteLoading}
          isInFavorites={isMovieInFavorites}
        />
      </section>

      <section className="about-movie">
        <h2 className="about-movie__title">О фильме</h2>
        <ul className="about-movie__list">
          <li className="about-movie__item">
            <span className="about-movie__inner">
              <span className="about-movie__label">Язык оригинала</span>
              <span className="about-movie__dotted"></span>
            </span>
            <span className="about-movie__value">{movie.language ? getFullLanguageName(movie.language) : "Нет информации"}</span>
          </li>
          <li className="about-movie__item">
            <span className="about-movie__inner">
              <span className="about-movie__label">Бюджет</span>
              <span className="about-movie__dotted"></span>
            </span>
            <span className="about-movie__value">
              {movie.budget ? `${formatCurrency(movie.budget)} руб.` : "Нет информации"}
            </span>
          </li>
          <li className="about-movie__item">
            <span className="about-movie__inner">
              <span className="about-movie__label">Выручка</span>
              <span className="about-movie__dotted"></span>
            </span>
            <span className="about-movie__value">
              {movie.revenue ? `${formatCurrency(movie.revenue)} руб.` : "Нет информации"}
            </span>
          </li>
          <li className="about-movie__item">
            <span className="about-movie__inner">
              <span className="about-movie__label">Режиссёр</span>
              <span className="about-movie__dotted"></span>
            </span>
            <span className="about-movie__value">
              {movie.director ? movie.director : "Нет информации"}</span>
          </li>
          <li className="about-movie__item">
            <span className="about-movie__inner">
              <span className="about-movie__label">Продакшен</span>
              <span className="about-movie__dotted"></span>
            </span>
            <span className="about-movie__value">{movie.production ? movie.production : "Нет информации"}</span>
          </li>
          <li className="about-movie__item">
            <span className="about-movie__inner">
              <span className="about-movie__label">Награды</span>
              <span className="about-movie__dotted"></span>
            </span>
            <span className="about-movie__value">{movie.awardsSummary ? movie.awardsSummary : "Нет информации"}</span>
          </li>
        </ul>
      </section>

      {showAuthModal && (
        <AuthForm
          onClose={closeAuthModal}
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      {showTrailerModal && movie?.trailerUrl && (
        <TrailerModal
          movie={movie}
          onClose={closeTrailerModal}
        />
      )}
    </>
  );
};

export default MoviePage;