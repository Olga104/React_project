import { z } from 'zod';

export const MovieSchema = z.object({
  id: z.number(),
  title: z.string(),
  originalTitle: z.string(),
  language: z.string(),
  releaseYear: z.number().nullable().optional(),
  releaseDate: z.string().nullable().optional(),
  genres: z.array(z.string()).nullable().optional(),
  plot: z.string().nullable().optional(),
  runtime: z.number().nullable().optional(),
  budget: z.string().nullable().optional(),
  revenue: z.string().nullable().optional(),
  homepage: z.string().nullable().optional(),
  status: z.string(),
  posterUrl: z.string().nullable().optional(),
  backdropUrl: z.string().nullable().optional(),
  trailerUrl: z.string().nullable().optional(),
  trailerYoutubeId: z.string().optional(),
  tmdbRating: z.number(),
  searchL: z.string().optional(),
  keywords: z.array(z.string()).optional(),
  countriesOfOrigin: z.array(z.string()).optional(),
  languages: z.array(z.string()).optional(),
  cast: z.array(z.string()).optional(),
  director: z.string().nullable().optional(),
  production: z.string().nullable().optional(),
  awardsSummary: z.string().nullable().optional(),
});

export type Movie = z.infer<typeof MovieSchema>;

export const MovieList = z.array(MovieSchema);
export type MovieList = z.infer<typeof MovieList>;

export const SearchMoviesResponseSchema = z.array(MovieSchema);
export type SearchMoviesResponse = z.infer<typeof SearchMoviesResponseSchema>;

export const FetchMovieListSchema = z.object({
  list: MovieList,
});

export type FetchMovieListResponse = z.infer<typeof FetchMovieListSchema>;