import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { fetchMoviesByGenre } from "../../api/MovieApi";
import { FetchMovieListResponse } from "../../types/Movie";
import { translateGenre } from "../../utils/translation";
import "./GenreMoviesPage.css";
import { MoviesCard } from "../../components/MoviesCard/MoviesCard";
import IconArrow from "../../../assets/svg/icon-arrow.svg?react"
import { Loader } from "../../components/ui/Loader/Loader";
import { Button } from "../../components/ui/Button/Button";

const GenreMoviesPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [moviesData, setMoviesData] = useState<FetchMovieListResponse>({ list: [] });
  const [initialLoading, setInitialLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const genre = searchParams.get("genre") || "";
  const translatedGenre = translateGenre(genre);

  useEffect(() => {
    let isMounted = true;

    const loadMovies = async () => {
      if (!genre) return;

      try {
        setInitialLoading(true);
        setError(null);
        const response = await fetchMoviesByGenre(genre, 1, "");

        if (isMounted) {
          setMoviesData(response);
          setPage(1);
          setHasMore(response.list.length === 10);
        }
      } catch (err) {
        if (isMounted) {
          setError("Не удалось загрузить фильмы");
          console.error("Error loading movies by genre:", err);
        }
      } finally {
        if (isMounted) {
          setInitialLoading(false);
        }
      }
    };

    loadMovies();

    return () => {
      isMounted = false;
    };
  }, [genre]);

  const loadMoreMovies = async () => {
    try {
      setLoadingMore(true);
      setError(null);

      const nextPage = page + 1;

      const response = await fetchMoviesByGenre(genre, nextPage, "");

      if (response.list.length > 0) {
        setMoviesData(prevData => {
          const newData = {
            list: [...prevData.list, ...response.list]
          };
          return newData;
        });
        setPage(nextPage);
        const moreAvailable = response.list.length === 10;
        setHasMore(moreAvailable);
      } else {
        setHasMore(false);
      }
    } catch (err) {
      setError("Не удалось загрузить дополнительные фильмы");
      console.error("Error loading more movies:", err);
    } finally {
      setLoadingMore(false);
    }
  };

  const movies = moviesData.list;

  if (initialLoading) {
    return <Loader />;
  }

  if (error) {
    return <div className="genre-movies__error">{error}</div>;
  }

  return (
    <section className="genre-movies">
      <div className="genre-movies__wrapper">
        <h2 className="genre-movies__title">
          <Link to="/genres" className="genre-movies__back-link">
            <IconArrow className="genre-movies__arrow" />
            {translatedGenre}
          </Link>
        </h2>
        <ul className="genre-movies__list">
          {movies.map((movie) => (
            <li className="genre-movies__item" key={movie.id}>
              <MoviesCard
                movie={movie}
                className="genre-movies__img"
                onMovieClick={(movieId) => navigate(`/movie/${movieId}`)}
                variant="compact" />
            </li>
          ))}
        </ul>

        {movies.length === 0 && !initialLoading && (
          <div className="genre-movies__empty">
            Фильмы в данном жанре не найдены
          </div>
        )}

        {hasMore && movies.length > 0 && (
          <div className="genre-movies__load-more">
            <Button
              onClick={loadMoreMovies}
              type="button"
              kind="primary"
              isDisabled={loadingMore}
              className="genre-movies__load-more-btn"
            >
              Показать еще
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default GenreMoviesPage;