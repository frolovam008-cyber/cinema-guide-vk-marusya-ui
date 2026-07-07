import React from "react";
import { Button } from "../Button";
import { HeartIcon } from "../../icons/HeartIcon";
import "./FavoriteButton.scss";

type FavoriteButtonProps = {
  isFavorite: boolean;
  onToggle: () => void;
  size?: number;
};

export const FavoriteButton: React.FC<FavoriteButtonProps> = React.memo(
  ({ isFavorite, onToggle, size = 24 }) => (
    <div className="favorite-wrapper">
      <Button
        icon={<HeartIcon filled={isFavorite} size={size} />}
        className={`favorite-btn ${isFavorite ? "is-active" : ""}`}
        onClick={onToggle}
      />
      {isFavorite && (
        <div className="heart-burst">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      )}
    </div>
  ),
);
