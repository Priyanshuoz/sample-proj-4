import React from "react";
import { useMovieContext } from "../Contexts/MovieContext";

const MovieCard = ({ movie }) => {
  const {isFavourite, addToFavourites, removeFromFavourites} = useMovieContext();
  const favourite = isFavourite(movie.id);
 
  const onFavouriteClick = (e) =>{
    e.preventDefault()
    if(favourite) removeFromFavourites(movie.id)
    else addToFavourites(movie)
  }

  const releaseYear = movie.release_date  
    ? movie.release_date.split("-")[0]
    : "TBA";

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-2 hover:border-sky-400/30 hover:bg-white/[0.08]">
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-slate-800">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-90" />
        <div className="absolute left-4 top-4 rounded-full border border-white/15 bg-slate-950/70 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-slate-200 backdrop-blur">
          {releaseYear}
        </div>
        <button
          className={`absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-slate-950/70 text-lg ${favourite ? 'text-red-700' : 'text-white'}  shadow-lg shadow-black/20 transition duration-200 hover:bg-sky-400`}
          aria-label="Add to favourites"
          onClick={onFavouriteClick}
        >
          ❤︎
        </button>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h2 className="text-lg font-semibold leading-7 text-white">
          {movie.title}
        </h2>
        <p className="text-sm text-slate-300">Released {releaseYear}</p>
      </div>
    </div>
  );
};

export default MovieCard;
