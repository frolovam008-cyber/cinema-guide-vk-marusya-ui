import styles from "../../components/Rating/Rating.module.scss";

export const getRatingClass = (rating: number): string => {
  if (rating <= 4.2) return styles["rating--red"];
  if (rating <= 6.3) return styles["rating--gray"];
  if (rating <= 7.5) return styles["rating--green"];
  if (rating <= 10) return styles["rating--gold"];
  return "";
};
