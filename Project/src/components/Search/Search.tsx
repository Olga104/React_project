import { FC, useEffect, useRef } from 'react';
import IconClose from '../../../assets/svg/icon-search-close.svg?react';
import IconSearch from '../../../assets/svg/icon-search.svg?react';
import './Search.css';
import { FormField } from '../ui/FormField/FormField';

export interface SearchProps {
  onSearch: (query: string) => void;
  onChange?: (query: string) => void;
  value?: string;
  isMobile?: boolean;
  isExpanded?: boolean;
  onExpandChange?: (expanded: boolean) => void;
}

export const Search: FC<SearchProps> = ({
  onSearch,
  onChange,
  value = '',
  isMobile = false,
  isExpanded = false,
  onExpandChange,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isMobile && value) {
      onExpandChange?.(true);
    }
  }, [isMobile, value, onExpandChange]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    onChange?.(newValue);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(value);
    if (isMobile) {
      inputRef.current?.blur();
    }
  };

  const handleClear = () => {
    onChange?.('');
    onSearch('');
    if (isMobile && isExpanded) {
      inputRef.current?.focus();
    }
  };

  const handleSearchIconClick = () => {
    if (isMobile && !isExpanded) {
      onExpandChange?.(true);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  };

  const handleCloseMobileSearch = () => {
    if (isMobile && isExpanded) {
      onExpandChange?.(false);
      onChange?.('');
      onSearch('');
    }
  };

  const handleMainButtonClick = () => {
    if (value) {
      handleClear();
    } else {
      handleCloseMobileSearch();
    }
  };

  return (
    <form
      className={`search ${isMobile ? 'search--mobile' : ''} ${isExpanded ? 'search--expanded' : ''}`}
      onSubmit={handleSubmit}
    >
      {!isMobile && (
        <>
          <input
            ref={inputRef}
            className="search__input"
            aria-label='Поиск фильмов'
            placeholder='Поиск'
            value={value}
            onChange={handleChange}
            type="text"
          />
          {value && (
            <button
              type='button'
              className='search__btn-close'
              onClick={handleClear}
              aria-label='Очистить поиск'
            >
              <IconClose width={24} height={24} />
            </button>
          )}
          <IconSearch className="search__icon-search" /></>

      )}

      {isMobile && (
        <>
          {!isExpanded && (
            <button
              type="button"
              className="search__mobile-trigger"
              onClick={handleSearchIconClick}
              aria-label="Открыть поиск"
            >
              <IconSearch className="search__icon-search-mobile"
                width={24}
                height={24}
              />
            </button>
          )}

          {isExpanded && (
            <FormField className='search__label'>
              <input
                ref={inputRef}
                className="search__input"
                aria-label='Поиск фильмов'
                placeholder='Поиск'
                value={value}
                name='search'
                onChange={handleChange}
                type="text"
                enterKeyHint="search"
                inputMode="search"
              />
              <IconSearch className={value ? 'search__icon-search search__icon-search--active' : 'search__icon-search'} />

              <button
                type='button'
                className='search__btn-main'
                onClick={handleMainButtonClick}
              >
                <IconClose
                  className='search__btn-icon'
                  width={24}
                  height={24} />
              </button>

            </FormField>
          )}
        </>
      )}
    </form>
  )
};