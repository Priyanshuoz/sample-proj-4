import React from "react";
import { useMovieContext } from "../Contexts/MovieContext";
import MovieCard from "../Components/MovieCard";

const Favourite = () => {
  const { favourites } = useMovieContext();

  if (favourites) {
    return (
      <div>
        <h2>Your Favourite Movies</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6 p-4 w-full box-border">
          {favourites.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 w-full box-border">
      <div className="text-center bg-white/5 rounded-xl my-8 mx-auto max-w-[600px] py-16 px-8">
        <h2 className="mb-4 text-[2rem] text-[#e50914]">
          No Favorite Movies Yet
        </h2>
        <p className="text-[#999] text-xl leading-[1.6]">
          Start adding movies to your favorites and they will appear here!
        </p>
      </div>
    </div>
  );
};

export default Favourite;
