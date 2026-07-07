import React from "react";
import { GenresList } from "../../components/Genre/GenresList/GenresList";
import { genres } from "../../components/Genre/GenresData/GenresData";
import "./GenresPage.scss";

export const GenresPage: React.FC = () => (
  <div className="genres">
    <h2 className="genres__title">Жанры фильмов</h2>
    <GenresList genres={genres} />
  </div>
);

export default GenresPage;
