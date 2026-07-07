import React from "react";
import type { Movie } from "../../../types/types";
import Rating from "../../Rating/Rating";
import "./SearchMovieCardSwiper.scss";
import defaultImg from "../../../assets/images/default.jpg";

interface MovieCardProps {
  movie: Movie;
  onClick?: () => void;
}

export const SearchMovieCardSwiper: React.FC<MovieCardProps> = ({
  movie,
  onClick,
}) => {
  return (
    <div
      className="search-card-swiper"
      onClick={(e) => {
        e.stopPropagation(); // предотвращаем всплытие события наружу
        onClick?.(); // вызываем навигацию/выбор
      }}
    >
      <div className="search-card-swiper__top">
        <img
          className="search-card-swiper__top-img"
          src={movie.backdropUrl || defaultImg}
          alt={movie.title}
        />
      </div>
      <div className="search-card-swiper__bottom">
        <div className="search-card-swiper__bottom-info">
          <Rating
            value={movie.tmdbRating}
            className=" search-card-swiper__bottom-rating rating--small"
          />
          <span className="search-card-swiper__bottom-year">
            {movie.releaseYear}
          </span>
          <span className="search-card-swiper__bottom-genres">
            {movie.genres.slice(0, 1).join(", ") || "Жанр не указан"}
          </span>
        </div>
        <span className="search-card-swiper__bottom-runtime">
          {movie.runtime} мин
        </span>
        <div className="search-card-swiper__bottom-title">
          <h4 className="search-card-swiper__title">{movie.title}</h4>
        </div>
      </div>
    </div>
  );
};
