import { FC } from "react";
import { GenreCard } from "../GenreCard/GenreCard";
import "./GenresList.css"

export interface GenresListProps {
  genresList: string[];
}

export const GenresList: FC<GenresListProps> = ({ genresList }) => {
  return (
    <ul className="genres__list">
      {genresList.map((genre, index) => (
        <li className="genres__item" key={index}>
          <GenreCard genre={genre} />
        </li>
      ))}
    </ul>
  )
}