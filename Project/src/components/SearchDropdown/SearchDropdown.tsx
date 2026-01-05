import { FC } from "react";
import { Movie } from "../../types/Movie";
import { Loader } from "../ui/Loader/Loader";
import "./SearchDropdown.css";
import { SearchDropdownCard } from "../SearchDropdownCard/SearchDropdownCard";

interface SearchDropdownProps {
  loading: boolean;
  results: Movie[];
  query: string;
  onMovieClick: (movie: Movie) => void;
  onClose?: () => void;
}

export const SearchDropdown: FC<SearchDropdownProps> = ({
  loading,
  results,
  query,
  onMovieClick,
  onClose,
}) => {
  if (loading) {
    return (
      <div className="search-dropdown">
        <Loader />
      </div>
    );
  }

  if (results.length === 0 && query) {
    return (
      <div className="search-dropdown">
        <div className="search-dropdown__error">
          Ничего не найдено
        </div>
      </div>
    );
  }

  if (results.length === 0) {
    return null;
  }

  return (
    <ul className="search-dropdown">
      {results.map((movie) => (
        <li key={movie.id}>
          <SearchDropdownCard
            key={movie.id}
            movie={movie}
            onClick={onMovieClick}
            onClose={onClose}
          />
        </li>
      ))
      }
    </ul >
  );
};