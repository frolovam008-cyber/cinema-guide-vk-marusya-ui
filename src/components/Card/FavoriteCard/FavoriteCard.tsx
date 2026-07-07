import React from "react";
import { Button } from "../../../shared/ui/Button/Button";
import { CrossIcon } from "../../../shared/ui/icons";
import defaultImg from "../../../assets/images/default.jpg";

type Movie = {
  id: number;
  posterUrl: string;
  title: string;
};

type FavoriteCardProps = {
  movie: Movie;
  onClick: () => void;
  onRemove: (id: number) => void;
  removing?: boolean;
};

export const FavoriteCard: React.FC<FavoriteCardProps> = React.memo(
  ({ movie, onClick, onRemove, removing }) => {
    return (
      <Button
        type="button"
        className={`favorites__card ${removing ? "removing" : ""}`}
        onClick={onClick}
      >
        <img
          className="favorites__img"
          src={movie.posterUrl || defaultImg}
          alt={movie.title}
        />
        <Button
          onClick={(e) => {
            e.stopPropagation();
            onRemove(movie.id);
          }}
          // Используем JSX для мемо-компонента
          icon={<CrossIcon />}
          className="btn--remove favorites__remove-btn"
        />
      </Button>
    );
  },
);
