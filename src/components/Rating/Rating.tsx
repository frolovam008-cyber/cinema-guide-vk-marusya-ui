import React from "react";
import "./Rating.scss";
import { StarIcon } from "../../shared/ui/icons";

interface RatingRange {
  max: number;
  color: string;
}

interface RatingProps {
  value: number;
  ranges?: RatingRange[];
  className?: string;
}

const defaultRanges: RatingRange[] = [
  { max: 4.2, color: "red" },
  { max: 6.3, color: "gray" },
  { max: 7.5, color: "green" },
  { max: 10, color: "gold" },
];

const Rating: React.FC<RatingProps> = ({
  value,
  ranges = defaultRanges,
  className,
}) => {
  const color =
    ranges.find((range) => value <= range.max)?.color ?? "transparent";
  const safeValue = Number.isFinite(value) ? value : 0;

  const formattedValue = new Intl.NumberFormat("ru-RU", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(safeValue);

  return (
    <span
      className={`rating ${className ?? ""}`} 
      style={{ backgroundColor: color }}
    >
      <span className="rating__star">
        <StarIcon />
      </span>
      <span className="rating__value">{formattedValue}</span>
    </span>
  );
};

export default Rating;
