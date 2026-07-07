import { createAsyncThunk } from "@reduxjs/toolkit";
import { genresApi } from "../../api/genresApi";
import { handleAxiosError } from "../../utils/helpers/handleAxiosError";

export const fetchGenres = createAsyncThunk<
  string[], // возвращаемый тип
  void, // аргументы нет
  { rejectValue: string } // тип для rejectWithValue
>("genres/fetchGenres", async (_, { rejectWithValue }) => {
  try {
    const response = await genresApi.getGenres();
    return response.data as string[];
  } catch (error: unknown) {
    return rejectWithValue(handleAxiosError(error, "Failed to fetch genres"));
  }
});
