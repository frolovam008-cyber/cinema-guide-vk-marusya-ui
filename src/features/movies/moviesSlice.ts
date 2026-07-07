import { createSlice, isAnyOf } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Movie } from "../../types/types";

import {
  fetchMovies,
  fetchTop10,
  fetchRandomMovie,
  searchMovies,
  fetchMovieById,
} from "./moviesThunk";

interface MoviesState {
  list: Movie[];
  top10: Movie[];
  random: Movie | null;
  currentMovie: Movie | null;

  loading: boolean;
  error: string | null;

  // search
  searchQuery: string;
  searchResults: Movie[];
  searchLoading: boolean;
  searchError: string | null;
  searchOpen: boolean;
}

const initialState: MoviesState = {
  list: [],
  top10: [],
  random: null,
  currentMovie: null,

  loading: false,
  error: null,

  searchQuery: "",
  searchResults: [],
  searchLoading: false,
  searchError: null,
  searchOpen: false,
};

const moviesSlice = createSlice({
  name: "movies",
  initialState,

  reducers: {
    resetError(state) {
      state.error = null;
    },

    resetCurrentMovie(state) {
      state.currentMovie = null;
    },

    // ---------- SEARCH ----------

    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
      state.searchOpen = true;
    },

    openSearchDropdown(state) {
      state.searchOpen = true;
    },

    closeSearchDropdown(state) {
      state.searchOpen = false;
    },

    clearSearch(state) {
      state.searchQuery = "";
      state.searchResults = [];
      state.searchLoading = false;
      state.searchError = null;
      state.searchOpen = false;
    },
  },

  extraReducers: (builder) => {
    // ===== fulfilled =====

    builder
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchTop10.fulfilled, (state, action) => {
        state.loading = false;
        state.top10 = action.payload;
      })
      .addCase(fetchRandomMovie.fulfilled, (state, action) => {
        state.loading = false;
        state.random = action.payload;
      })
      .addCase(fetchMovieById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentMovie = action.payload;
      });

    // ===== search =====

    builder
      .addCase(searchMovies.pending, (state) => {
        state.searchLoading = true;
        state.searchError = null;
        state.searchOpen = true;
      })

      .addCase(searchMovies.fulfilled, (state, action) => {
        state.searchResults = action.payload;
        state.searchLoading = false;

        // dropdown открыт даже если пусто — UX поиска
        state.searchOpen = true;
      })

      .addCase(searchMovies.rejected, (state, action) => {
        state.searchLoading = false;
        state.searchError = (action.payload as string) ?? "Search failed";
        state.searchOpen = true;
      });

    // ===== global async =====

    const asyncThunks = [
      fetchMovies,
      fetchTop10,
      fetchRandomMovie,
      fetchMovieById,
    ];

    builder
      .addMatcher(isAnyOf(...asyncThunks.map((t) => t.pending)), (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(
        isAnyOf(...asyncThunks.map((t) => t.rejected)),
        (state, action) => {
          state.loading = false;
          state.error =
            (action.payload as string) ??
            action.error.message ??
            "Something went wrong";
        },
      );
  },
});

export const {
  resetError,
  resetCurrentMovie,
  setSearchQuery,
  openSearchDropdown, // ← добавили
  closeSearchDropdown,
  clearSearch,
} = moviesSlice.actions;

export default moviesSlice.reducer;
