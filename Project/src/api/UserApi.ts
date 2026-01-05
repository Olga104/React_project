import { SuccessfulResult, SuccessfulResultSchema } from "../types/Response";
import { User, UserSchema } from "../types/User";
import { validateResponse } from "../utils/validateResponse";
import { API_BASE_URL, defaultConfig } from "./config";

interface Login {
  email: string,
  password: string,
}

export function login(data: Login): Promise<SuccessfulResult> {
  const formData = new URLSearchParams();
  formData.append('email', data.email);
  formData.append('password', data.password);

  return fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    credentials: 'include',
    ...defaultConfig,
    body: formData,
  })
    .then(validateResponse)
    .then((response) => response.json())
    .then((data) => {
      return SuccessfulResultSchema.parse(data);
    })
};

export function logout(): Promise<SuccessfulResult> {
  return fetch(`${API_BASE_URL}/auth/logout`, {
    credentials: 'include',
  })
    .then(validateResponse)
    .then((response) => response.json())
    .then((data) => SuccessfulResultSchema.parse(data))
};

type RegisterUser = {
  email: string,
  password: string,
  name: string,
  surname: string,
}

export function registerUser(data: RegisterUser): Promise<SuccessfulResult> {
  const formData = new URLSearchParams();
  formData.append('email', data.email);
  formData.append('password', data.password);
  formData.append('name', data.name);
  formData.append('surname', data.surname);

  return fetch(`${API_BASE_URL}/user`, {
    method: 'POST',
    credentials: 'include',
    ...defaultConfig,
    body: formData
  })
    .then(validateResponse)
    .then((response) => response.json())
    .then((data) => {
      return SuccessfulResultSchema.parse(data);
    })
};

export function fetchUser(): Promise<User> {
  return fetch(`${API_BASE_URL}/profile`, {
    credentials: 'include',
  })
    .then(validateResponse)
    .then((response) => response.json())
    .then((data) => UserSchema.parse(data))
}