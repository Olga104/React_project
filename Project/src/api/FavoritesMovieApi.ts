import { UserPartial, UserPartialSchema } from "../types/User";
import { FetchMovieListResponse, FetchMovieListSchema } from "../types/Movie";
import { validateResponse } from "../utils/validateResponse";
import { API_BASE_URL, defaultConfig } from "./config";

export function fetchFavoritesMovie(): Promise<FetchMovieListResponse> {
  return fetch(`${API_BASE_URL}/favorites`, {
    credentials: 'include',
  })
    .then(validateResponse)
    .then((response) => response.json())
    .then((data) => {
      if (Array.isArray(data)) {
        return FetchMovieListSchema.parse({ list: data });
      }
      return FetchMovieListSchema.parse(data);
    })
};

type Data = {
  id: number,
}

export function fetchAddFavoritesMovie(data: Data): Promise<UserPartial> {
  const formData = new URLSearchParams();
  formData.append('id', data.id.toString())

  return fetch(`${API_BASE_URL}/favorites`, {
    method: 'POST',
    credentials: 'include',
    ...defaultConfig,
    body: formData,
  })
    .then(validateResponse)
    .then((response) => response.json())
    .then((data) => UserPartialSchema.parse(data));

};

export function fetchRemoveFavorites(data: Data): Promise<UserPartial> {
  return fetch(`${API_BASE_URL}/favorites/${data.id}`, {
    method: 'DELETE',
    credentials: 'include',
  })
    .then(validateResponse)
    .then((response) => response.json())
    .then((data) => UserPartialSchema.parse(data));
};