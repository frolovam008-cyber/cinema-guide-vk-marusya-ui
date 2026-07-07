import { createAsyncThunk } from "@reduxjs/toolkit";
import { moviesApi } from "../../api/moviesApi/moviesApi";
import type { Movie } from "../../types/types";
import { handleAxiosError } from "../../utils/helpers/handleAxiosError";
import type { GetMoviesFilters } from "../../api/moviesApi/moviesApiTypes";

// Fetch all movies с фильтрами
export const fetchMovies = createAsyncThunk<
  Movie[], // возвращаемый тип
  GetMoviesFilters | undefined, // аргумент (опциональные фильтры)
  { rejectValue: string } // тип для rejectWithValue
>("movies/fetchMovies", async (filters, { rejectWithValue }) => {
  try {
    const response = await moviesApi.getMovies(filters);
    return response.data as Movie[];
  } catch (error: unknown) {
    return rejectWithValue(handleAxiosError(error, "Failed to fetch movies"));
  }
});

// Search movies by title
export const searchMovies = createAsyncThunk<
  Movie[],
  string,
  { rejectValue: string }
>("movies/searchMovies", async (query, { rejectWithValue }) => {
  try {
    const response = await moviesApi.getMovies({ title: query });
    return response.data as Movie[];
  } catch (error: unknown) {
    return rejectWithValue(handleAxiosError(error, "Failed to search movies"));
  }
});

// Fetch top 10 movies
export const fetchTop10 = createAsyncThunk<
  Movie[],
  void,
  { rejectValue: string }
>("movies/fetchTop10", async (_, { rejectWithValue }) => {
  try {
    const response = await moviesApi.getTop10();
    return response.data as Movie[];
  } catch (error: unknown) {
    return rejectWithValue(
      handleAxiosError(error, "Failed to fetch top 10 movies"),
    );
  }
});

// Fetch random movie
export const fetchRandomMovie = createAsyncThunk<
  Movie,
  void,
  { rejectValue: string }
>("movies/fetchRandomMovie", async (_, { rejectWithValue }) => {
  try {
    const response = await moviesApi.getRandomMovie();
    return response.data as Movie;
  } catch (error: unknown) {
    return rejectWithValue(
      handleAxiosError(error, "Failed to fetch random movie"),
    );
  }
});

// Fetch movie by id
export const fetchMovieById = createAsyncThunk<
  Movie,
  number,
  { rejectValue: string }
>("movies/fetchMovieById", async (movieId, { rejectWithValue }) => {
  try {
    const response = await moviesApi.getMovieById(movieId);
    return response.data as Movie;
  } catch (error: unknown) {
    return rejectWithValue(handleAxiosError(error, "Failed to fetch movie"));
  }
});
