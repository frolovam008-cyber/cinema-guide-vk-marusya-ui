import type { Genre } from "../GenresData/GenresData";
import { GenreCard } from "../GenreCard/GenreCard";

interface GenresListProps {
  genres: Genre[];
}

export const GenresList = ({ genres }: GenresListProps) => {
  return (
    <ul className="genres__list">
      {genres.map((genre) => (
        <GenreCard key={genre.id} genre={genre} />
      ))}
    </ul>
  );
};
