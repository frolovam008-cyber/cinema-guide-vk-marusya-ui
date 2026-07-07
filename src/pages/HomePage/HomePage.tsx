import React from "react";
import { RandomMovieCard } from "../../components/Card/RandomMovieCard/RandomMovieCard";
import { TopMoviesList } from "../../components/TopMovieList/TopMovieList";

export const Home: React.FC = () => {
  return (
    <div className="home">
      <RandomMovieCard />
      <TopMoviesList />
    </div>
  );
};

export default Home;
