import {
  FetchMovieListResponse,
  FetchMovieListSchema,
  Movie,
  MovieSchema,
  SearchMoviesResponseSchema
} from "../types/Movie";
import { validateResponse } from "../utils/validateResponse";
import { API_BASE_URL } from "./config";
import { z } from "zod";

export function fetchRandomMovie(): Promise<Movie> {
  return fetch(`${API_BASE_URL}/movie/random`, {
    credentials: 'include',
  })
    .then(validateResponse)
    .then((response) => response.json())
    .then((data) => MovieSchema.parse(data));
};

export function fetchTopMovies(): Promise<FetchMovieListResponse> {
  return fetch(`${API_BASE_URL}/movie/top10`, {
    credentials: 'include',
  })
    .then(validateResponse)
    .then((response) => response.json())
    .then((data) => {
      if (Array.isArray(data)) {
        const transformedData = { list: data };
        return FetchMovieListSchema.parse(transformedData);
      }
      return FetchMovieListSchema.parse(data);
    });
};

export function fetchGenres(): Promise<string[]> {
  return fetch(`${API_BASE_URL}/movie/genres`, {
    credentials: 'include',
  })
    .then(validateResponse)
    .then((response) => response.json())
    .then((data) => z.array(z.string()).parse(data));
};

export function fetchMoviesByGenre(genre: string, page: number = 1, title: string = ""): Promise<FetchMovieListResponse> {
  const params = new URLSearchParams({
    genre,
    page: page.toString(),
    count: '10',
  });

  if (title) {
    params.append('title', title);
  }

  return fetch(`${API_BASE_URL}/movie?${params}`, {
    credentials: 'include',
  })
    .then(validateResponse)
    .then((response) => response.json())
    .then((data) => {
      const transformedData = { list: data };
      return FetchMovieListSchema.parse(transformedData);
    });
};

export function fetchMovie(id: number): Promise<Movie> {
  return fetch(`${API_BASE_URL}/movie/${id}`, {
    credentials: 'include',
  })
    .then(validateResponse)
    .then((response) => response.json())
    .then((data) => MovieSchema.parse(data));
};

export function fetchSearchMovies(query: string): Promise<Movie[]> {
  const params = new URLSearchParams({
    title: query
  });

  return fetch(`${API_BASE_URL}/movie?${params}`, {
    credentials: 'include',
  })
    .then(validateResponse)
    .then((response) => response.json())
    .then((data) => SearchMoviesResponseSchema.parse(data));
};