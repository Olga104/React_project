import { FC, useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Movie } from "../../types/Movie";
import { fetchSearchMovies } from "../../api/MovieApi";
import "./Header.css";
import { Loader } from "../ui/Loader/Loader";
import { AuthForm } from "../AuthForm/AuthForm";
import { useUser } from "../../contexts/UserContext";
import { Search } from "../Search/Search";
import { SearchDropdown } from "../SearchDropdown/SearchDropdown";
import IconUser from "../../../assets/svg/icon-user.svg?react";
import IconUserFill from "../../../assets/svg/icon-user-fill.svg?react";
import IconGenres from "../../../assets/svg/icon-genres.svg?react";

export interface IHeaderProps { }

const Header: FC<IHeaderProps> = () => {
  const { user, status } = useUser();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isMobileSearchExpanded, setIsMobileSearchExpanded] = useState(false);
  const searchRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setShowDropdown(false);
      return;
    }

    const search = async () => {
      setLoading(true);
      try {
        const response = await fetchSearchMovies(query);
        setResults(response.slice(0, 5));
        setShowDropdown(true);
      } catch (error) {
        console.error('Search error:', error);
        setResults([]);
      } finally {
        setLoading(false);
      }
    };

    const timeoutId = setTimeout(search, 300);
    return () => clearTimeout(timeoutId);
  }, [query]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleSearchChange = (searchQuery: string) => {
    setQuery(searchQuery);
  };

  const goToMovie = (movie: Movie) => {
    setShowDropdown(false);
    setQuery('');
    setIsMobileSearchExpanded(false);
    navigate(`/movie/${movie.id}`);
  };

  const handleSearch = (searchQuery: string) => {
    if (searchQuery.trim()) {
      setShowDropdown(false);
      setIsMobileSearchExpanded(false);
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const openAuthModal = () => {
    setShowAuthModal(true);
  };

  const closeAuthModal = () => {
    setShowAuthModal(false);
  };

  const handleLoginSuccess = () => {
    closeAuthModal();
  };

  if (status === "pending") {
    return <Loader />;
  }

  return (
    <>
      <header className="header">
        <div className="container">
          <>
            <div className="header__wrapper">
              <Link to={'/'} className="header__logo">
                <img
                  className="header__logo-img"
                  src='/assets/image/logo/main-logo-white.png'
                  srcSet="/assets/image/logo/main-logo-white@2x.png 2x"
                  alt="Логотип Маруся"
                  width={143}
                  height={32}
                />
              </Link>
              <div className="header__inner">
                <nav className="header__nav">
                  <NavLink to={'/'} className={({ isActive }) => isActive ? 'header-nav__main active' : 'header-nav__main'}>Главная</NavLink>
                  <NavLink to={'/genres'} className={({ isActive }) => isActive ? 'header-nav__genres active' : 'header-nav__genres'}>
                    <span className="header-nav__text-genre">Жанры</span>
                    <IconGenres
                      className="header-nav__icon-genre"
                      width={24}
                      height={24}
                    />
                  </NavLink>
                </nav>
                <div className="header__nav-search" ref={searchRef}>
                  <span className="header__search-deckstop">
                    <Search
                      onSearch={handleSearch}
                      onChange={handleSearchChange}
                      value={query}
                    />
                    {showDropdown && (
                      <SearchDropdown
                        loading={loading}
                        results={results}
                        query={query}
                        onMovieClick={goToMovie}
                      />
                    )}
                  </span>
                  <span className="header__search-mobile">
                    <Search
                      onSearch={handleSearch}
                      onChange={handleSearchChange}
                      value={query}
                      isMobile={true}
                      isExpanded={isMobileSearchExpanded}
                      onExpandChange={setIsMobileSearchExpanded}
                    />
                    {showDropdown && (
                      <SearchDropdown
                        loading={loading}
                        results={results}
                        query={query}
                        onMovieClick={goToMovie}
                      />
                    )}
                  </span>
                </div>
              </div>
              <div className="header__nav-auth">
                {user ? (
                  <NavLink to={'/profile'} className={({ isActive }) => isActive ? 'header__auth-button active' : 'header__auth-button'}>
                    <span className="header__user">{user.surname}</span>
                    <span className="header__user-icon">
                      <IconUserFill className="header__user-fill"
                        width={24}
                        height={24}
                      />
                    </span>
                  </NavLink>
                ) : (
                  <>
                    <button
                      className="header__button"
                      onClick={openAuthModal}
                      type="button"
                    >
                      Войти
                    </button>
                    <button
                      className="header__user-none"
                      onClick={openAuthModal}
                    >
                      <IconUser
                        width={24}
                        height={24}
                      />
                    </button>
                  </>)
                }
              </div>

            </div>
          </>
        </div>
      </header>

      {showAuthModal && (
        <AuthForm
          onClose={closeAuthModal}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
    </>
  );
}

export default Header;