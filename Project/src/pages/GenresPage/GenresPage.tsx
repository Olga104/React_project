import { useEffect, useState } from "react";
import { GenresList } from "../../components/GenresList/GenresList";
import { fetchGenres } from "../../api/MovieApi";
import "./GenresPage.css"
import { Loader } from "../../components/ui/Loader/Loader";

const GenresPage = () => {
  const [genres, setGenres] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadGenres = async () => {
      try {
        setLoading(true);
        const genresData = await fetchGenres();
        setGenres(genresData);
      } catch (err) {
        setError("Не удалось загрузить жанры");
        console.error("Error loading genres:", err);
      } finally {
        setLoading(false);
      }
    };

    loadGenres();
  }, []);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <section className="genres">
      <div className="genres__wrapper">
        <div className="genres__title">Жанры фильмов</div>
        <GenresList genresList={genres} />
      </div>
    </section>
  );
};

export default GenresPage;