import { genresImages } from "../../../assets/images/genres/genresImages";

export interface Genre {
  id: number;
  title: string;
  name: string;
  imageUrl: string;
}

export const genres: Genre[] = [
  { id: 1, title: "Драма", name: "drama", imageUrl: genresImages.drama },
  { id: 2, title: "Комедия", name: "comedy", imageUrl: genresImages.comedy },
  { id: 3, title: "Детектив", name: "crime", imageUrl: genresImages.crime },
  { id: 4, title: "Семейное", name: "family", imageUrl: genresImages.family },
  {
    id: 5,
    title: "Историческое",
    name: "history",
    imageUrl: genresImages.history,
  },
  {
    id: 6,
    title: "Триллер",
    name: "thriller",
    imageUrl: genresImages.thriller,
  },
  {
    id: 7,
    title: "Фантастика",
    name: "fantasy",
    imageUrl: genresImages.fantasy,
  },
  {
    id: 8,
    title: "Приключения",
    name: "adventure",
    imageUrl: genresImages.adventure,
  },
];
