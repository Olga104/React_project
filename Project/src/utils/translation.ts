export const genreTranslations: Record<string, string> = {
  'drama': 'Драма',
  'comedy': 'Комедия',
  'mystery': 'Детектив',
  'family': 'Семейное',
  'history': 'Историческое',
  'thriller': 'Триллер',
  'scifi': 'Научная фантастика',
  'adventure': 'Приключения',
  'horror': 'Ужасы',
  'stand-up': 'Стенд-ап',
  'fantasy': 'Фантастика',
  'romance': 'Романтика',
  'music': 'Музыкальный',
  'crime': 'Криминал',
  'tv-movie': 'Телефильм',
  'documentary': 'Документальный',
  'action': 'Боевик',
  'animation': 'Мультфильм',
  'war': 'Военный',
  'western': 'Вестерн',
};

export const translateGenre = (genre: string): string => {
  return genreTranslations[genre.toLowerCase()] || genre;
};