// Пользователь
export interface User {
  name: string;
  surname: string;
  email: string;
  favorites: Movie[]; // массив фильмов в избранном
}

// Для авторизации
export interface AuthInfo {
  email: string;
  password: string;
}

// Для успешного результата (например, logout)
export interface SuccessfulResult {
  result: boolean;
}

// Ошибки API
export interface ErrorResponse {
  error: string;
}

// Для регистрации
export interface RegisterData {
  email: string;
  password: string;
  name: string;
  surname: string;
}

// Фильмы
export interface Movie {
  id: number;
  title: string;
  originalTitle: string;
  language: string;
  releaseYear: number;
  releaseDate: string;
  genres: string[]; // массив жанров
  plot: string;
  runtime: number;
  budget: string;
  revenue: string;
  homepage: string;
  status: string;
  posterUrl: string;
  backdropUrl: string;
  trailerUrl: string;
  trailerYoutubeId: string;
  tmdbRating: number;
  searchL: string;
  keywords: string[];
  countriesOfOrigin: string[];
  languages: string[];
  cast: string[];
  director: string;
  production: string;
  awardsSummary: string;
}

// Универсальный ответ API
export interface ApiResponse {
  code: number;
  type: string;
  message: string;
}
