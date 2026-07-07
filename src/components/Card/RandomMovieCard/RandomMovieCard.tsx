import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../../store/store";
import { fetchRandomMovie } from "../../../features/movies/moviesThunk";
import { useNavigate } from "react-router-dom";
import { Button } from "../../../shared/ui/Button/Button";
import { FavoriteButton } from "../../../shared/ui/Button/FavoriteButton/FavoriteButton";
import { RenewIcon } from "../../../shared/ui/icons";
import "./RandomMovieCard.scss";
import type { Movie } from "../../../types/types";
import Rating from "../../Rating/Rating";
import {
  addFavorite,
  removeFavorite,
} from "../../../features/favorites/favoritesTunk";
import { TrailerModal } from "../../../shared/ui/Modal/TrailerModal/TrailerModal";
import { toast } from "react-toastify";
import { openAuthModal } from "../../../features/auth/authSlice";
import defaultImg from "../../../assets/images/default.jpg";

export const RandomMovieCard: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { random, loading, error } = useSelector(
    (state: RootState) => state.movies,
  );
  const favorites = useSelector((state: RootState) => state.favorites.list);
  const isAuth = useSelector((state: RootState) => Boolean(state.auth.user));

  // состояния
  const [isPlotExpanded, setIsPlotExpanded] = useState(false);
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchRandomMovie());
  }, [dispatch]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!random) return null;

  const movie: Movie = random;

  const handleNextMovie = () => {
    dispatch(fetchRandomMovie());
    setIsPlotExpanded(false);
  };

  const togglePlot = () => {
    setIsPlotExpanded((prev) => !prev);
  };

  const handleMovieClick = (id: number) => {
    navigate(`/movie/${id}`);
  };

  const isFavorite = favorites.some((fav) => fav.id === movie.id);

  const handleFavoriteClick = () => {
    if (!isAuth) {
      toast.dismiss();
      toast.info("Войдите, чтобы добавить в избранное ❤️");
      dispatch(openAuthModal()); // ✅ открываем модалку авторизации
      return;
    }

    if (isFavorite) {
      dispatch(removeFavorite(movie.id));
    } else {
      dispatch(addFavorite(movie));
    }
  };

  return (
    <div className="random-movie-card">
      <div className="random-movie-card__container">
        {/* Левая часть */}
        <div className="random-movie-card__left">
          <div className="random-movie-card__left-info">
            <div className="random-movie-card__left-top">
              <Rating value={movie.tmdbRating} />
              <span className="random-movie-card__left-top-year">
                {movie.releaseYear}
              </span>
              <span className="random-movie-card__left-top-genres">
                {movie.genres?.slice(0, 2).join(", ") || "Жанр не указан"}
              </span>
              <span className="random-movie-card__left-top-runtime">
                {movie.runtime} мин
              </span>
            </div>

            <h2 className="random-movie-card__left-title">{movie.title}</h2>

            <p
              className={`random-movie-card__left-plot ${
                isPlotExpanded ? "expanded" : "collapsed"
              }`}
              onClick={togglePlot}
            >
              {movie.plot}
            </p>

            <div className="random-movie-card__left-buttons">
              <Button
                className="btn--trailer random-movie-card__btn-trailer"
                onClick={() => setIsTrailerOpen(true)}
              >
                Трейлер
              </Button>

              <div className="random-movie-card__buttons-container">
                <Button
                  className="btn--info"
                  onClick={() => handleMovieClick(movie.id)}
                >
                  О фильме
                </Button>

                <FavoriteButton
                  isFavorite={isFavorite}
                  onToggle={handleFavoriteClick}
                />

                <Button
                  icon={<RenewIcon />}
                  className="btn--icon-renew"
                  onClick={handleNextMovie}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Правая часть */}
        <div className="random-movie-card__right">
          <img
            src={movie.backdropUrl || movie.posterUrl || defaultImg}
            alt={movie.title}
          />
        </div>
      </div>

      {isTrailerOpen && movie.trailerUrl && (
        <TrailerModal
          trailerUrl={movie.trailerUrl}
          movieTitle={movie.title}
          onClose={() => setIsTrailerOpen(false)}
        />
      )}
    </div>
  );
};
