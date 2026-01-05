import { FC } from "react";
import { Link } from "react-router-dom";
import { translateGenre } from "../../utils/translation";
import "./GenreCard.css"

interface GenreCardProps {
  genre: string;
}

export const GenreCard: FC<GenreCardProps> = ({ genre }) => {
  const translatedGenre = translateGenre(genre);
  const genreUrl = `/movies?genre=${encodeURIComponent(genre)}`;

  return (
    <Link to={genreUrl} className="genre-card">
      <img
        className="genre-card__img"
        src={`/assets/image/genres/${genre.toLowerCase()}.png`}
        alt={genre}
        width={290}
        height={220}
      />
      <span className="genre-card__text">{translatedGenre}</span>
    </Link>
  )
}