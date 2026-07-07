import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store/store";
import { fetchMovieById } from "../../features/movies/moviesThunk";
import { MovieCard } from "../../components/Card/MovieCard/MovieCard";
import { resetCurrentMovie } from "../../features/movies/moviesSlice";
import "../../components/Card/MovieCard/MovieCard.scss";

const Movie: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch<AppDispatch>();

  const {
    currentMovie: movie,
    loading,
    error,
  } = useSelector((state: RootState) => state.movies);

  useEffect(() => {
    if (id) {
      dispatch(fetchMovieById(Number(id)));
    }

    return () => {
      dispatch(resetCurrentMovie());
    };
  }, [id, dispatch]);

  if (loading) return <div>Загрузка фильма...</div>;
  if (error) return <div>Ошибка: {error}</div>;
  if (!movie) return <div>Фильм не найден</div>;

  return (
    <div className="movie-page">
      <MovieCard movie={movie} />
    </div>
  );
};

export default Movie;
