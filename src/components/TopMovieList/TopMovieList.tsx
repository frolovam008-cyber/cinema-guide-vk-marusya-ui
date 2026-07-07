import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { AppDispatch, RootState } from "../../store/store";
import { fetchTop10 } from "../../features/movies/moviesThunk";
import { useIsUnder1280 } from "../../utils/helpers/isUnder1280";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import defaultImg from "../../assets/images/default.jpg";

import "swiper/css";
import "swiper/css/pagination";
import "./TopMovieList.scss";

export const TopMoviesList: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const isUnder1280 = useIsUnder1280();
  const { top10, loading, error } = useSelector(
    (state: RootState) => state.movies,
  );

  useEffect(() => {
    dispatch(fetchTop10());
  }, [dispatch]);

  if (loading) return <div>Loading Top 10...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!top10.length) return <div>Нет фильмов</div>;

  const handleClick = (id: number) => {
    navigate(`/movie/${id}`);
  };

  return (
    <div className="top-ten">
      <h2 className="top-ten__title">Топ 10 фильмов</h2>

      {isUnder1280 ? (
        <Swiper
          modules={[Pagination]}
          spaceBetween={24}
          slidesPerView="auto"
          pagination={{ clickable: true }}
        >
          {top10.map((movie, index) => (
            <SwiperSlide key={movie.id}>
              <button
                type="button"
                className="top-ten__card"
                data-index={index + 1}
                onClick={() => handleClick(movie.id)}
              >
                <img
                  className="top-ten__img"
                  src={movie.posterUrl || defaultImg}
                  alt={movie.title}
                />
              </button>
            </SwiperSlide>
          ))}
        </Swiper>
      ) : (
        <ul className="top-ten__list">
          {top10.map((movie, index) => (
            <li key={movie.id} className="top-ten__list-item">
              <button
                type="button"
                className="top-ten__card"
                data-index={index + 1}
                onClick={() => handleClick(movie.id)}
              >
                <img
                  className="top-ten__img"
                  src={movie.posterUrl || defaultImg}
                  alt={movie.title}
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
