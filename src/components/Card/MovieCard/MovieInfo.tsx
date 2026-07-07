import React from "react";
import type { Movie } from "../../../types/types";
import "./MovieInfo.scss";

interface MovieInfoProps {
  movie: Movie;
}

const formatMoney = (value: string | null) =>
  value ? `$${Number(value).toLocaleString("ru-RU")}` : "—";

const MovieInfo: React.FC<MovieInfoProps> = ({ movie }) => {
  console.log(movie);
  return (
    <div className="movie-info">
      <div className="movie-info__row">
        <div className="movie-info__row-left">
          <span className="movie-info__label">Язык оригинала</span>
          <span className="movie-info__dots" />
        </div>
        <span className="movie-info__value">{movie.languages[0] || "—"}</span>
      </div>

      <div className="movie-info__row">
        <div className="movie-info__row-left">
          <span className="movie-info__label">Бюджет</span>
          <span className="movie-info__dots" />
        </div>
        <span className="movie-info__value">{formatMoney(movie.budget)}</span>
      </div>

      <div className="movie-info__row">
        <div className="movie-info__row-left">
          <span className="movie-info__label">Выручка</span>
          <span className="movie-info__dots" />
        </div>
        <span className="movie-info__value">{formatMoney(movie.revenue)}</span>
      </div>

      <div className="movie-info__row">
        <div className="movie-info__row-left">
          <span className="movie-info__label">Режиссёр</span>
          <span className="movie-info__dots" />
        </div>
        <span className="movie-info__value">{movie.director ?? "—"}</span>
      </div>

      <div className="movie-info__row">
        <div className="movie-info__row-left">
          <span className="movie-info__label">Продакшен</span>
          <span className="movie-info__dots" />
        </div>
        <span className="movie-info__value">{movie.production ?? "—"}</span>
      </div>

      <div className="movie-info__row">
        <div className="movie-info__row-left">
          <span className="movie-info__label">Награды</span>
          <span className="movie-info__dots" />
        </div>
        <span className="movie-info__value">{movie.awardsSummary ?? "—"}</span>
      </div>
    </div>
  );
};

export default MovieInfo;
