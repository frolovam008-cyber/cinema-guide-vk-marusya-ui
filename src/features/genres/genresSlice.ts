import { createSlice, isAnyOf } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { fetchGenres } from "./genresThunk";

interface GenresState {
  genres: string[];
  loading: boolean;
  error: string | null;
}

const initialState: GenresState = {
  genres: [],
  loading: false,
  error: null,
};

const genresSlice = createSlice({
  name: "genres",
  initialState,
  reducers: {
    resetError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Fulfilled
    builder.addCase(
      fetchGenres.fulfilled,
      (state, action: PayloadAction<string[]>) => {
        state.loading = false;
        state.genres = action.payload;
      },
    );

    // Pending
    builder.addMatcher(isAnyOf(fetchGenres.pending), (state) => {
      state.loading = true;
      state.error = null;
    });

    // Rejected
    builder.addMatcher(isAnyOf(fetchGenres.rejected), (state, action) => {
      state.loading = false;
      state.error = (action.payload as string) || "Failed to fetch genres";
    });
  },
});

export const { resetError } = genresSlice.actions;
export default genresSlice.reducer;
