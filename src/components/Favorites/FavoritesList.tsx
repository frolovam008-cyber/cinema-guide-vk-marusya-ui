import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { RootState, AppDispatch } from "../../store/store";
import { useIsUnder1280 } from "../../utils/helpers/isUnder1280";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { removeFavorite } from "../../features/favorites/favoritesTunk";
import { FavoriteCard } from "../Card/FavoriteCard/FavoriteCard";

import "swiper/css";
import "swiper/css/pagination";
import "./FavoritesList.scss";

export const FavoritesList: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const isUnder1280 = useIsUnder1280();

  const { list, loading, error } = useSelector(
    (state: RootState) => state.favorites,
  );

  // Локальный список для плавного удаления (Swiper + сетка)
  const [localList, setLocalList] = useState(list);
  const [removingIds, setRemovingIds] = useState<number[]>([]);

  useEffect(() => {
    setLocalList(list); // синхронизируем с Redux
  }, [list]);

  if (loading) return <div>Загрузка избранных...</div>;
  if (error) return <div>Ошибка: {error}</div>;
  if (!list.length) return <div>Избранных фильмов нет</div>;

  const handleClick = (id: number) => navigate(`/movie/${id}`);

  const handleRemove = (id: number) => {
    setRemovingIds((prev) => [...prev, id]);

    // Сначала анимация удаления
    setTimeout(() => {
      setLocalList((prev) => prev.filter((m) => m.id !== id)); // локально удаляем
      dispatch(removeFavorite(id)); // потом обновляем Redux
      setRemovingIds((prev) => prev.filter((rid) => rid !== id));
    }, 300); // совпадает с CSS transition
  };

  return (
    <div className="favorites">
      {isUnder1280 ? (
        <Swiper
          modules={[Pagination]}
          spaceBetween={24}
          slidesPerView="auto"
          pagination={{ clickable: true }}
          breakpoints={{
            0: { pagination: false },
            768: { pagination: { clickable: true } },
          }}
        >
          {localList.map((movie) => (
            <SwiperSlide key={movie.id}>
              <FavoriteCard
                movie={movie}
                onClick={() => handleClick(movie.id)}
                onRemove={handleRemove}
                removing={removingIds.includes(movie.id)}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      ) : (
        <ul className="favorites__list">
          {localList.map((movie) => (
            <li
              key={movie.id}
              className="favorites__item"
              style={{ transition: "all 0.3s ease" }} // плавное смещение соседних карточек
            >
              <FavoriteCard
                movie={movie}
                onClick={() => handleClick(movie.id)}
                onRemove={handleRemove}
                removing={removingIds.includes(movie.id)}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
