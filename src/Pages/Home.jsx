import React, { useEffect, useState } from "react";
import MovieCard from "../Components/MovieCard";
import { getPopularMovie, searchMovie } from "../Services/api";

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [movieList, setMovieList] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        const popularMovies = await getPopularMovie();
        setMovieList(popularMovies);
      } catch (err) {
        console.log(err);
        setError("Failed to load the movie...");
      } finally {
        setLoading(false);
      }
    };

    loadPopularMovies();
  }, []);

  const searchHandle = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    if (loading) return;

    setLoading(true);
    try {
      const searchResult = await searchMovie(searchQuery);
      setMovieList(searchResult);
      setError(null);
    } catch (err) {
      console.log(err);
      setError("Failed to search movies...");
    } finally {
      setLoading(false);
    }

    setSearchQuery("");
  };

  return (
    <div className="w-full box-border py-4 sm:py-8">
      <form
        onSubmit={searchHandle}
        className="max-w-150 flex gap-4 px-4 box-border mx-auto mb-4 sm:mb-8"
      >
        <input
          onChange={(e) => {
            setSearchQuery(e.target.value);
          }}
          value={searchQuery}
          className="flex-1 px-4 py-3 border-none rounded bg-[#333] text-white text-base focus:outline-none focus:ring-2 focus:ring-[#666]"
          type="text"
          placeholder="Enter name of movie"
        />
        <button className="px-6 py-3 bg-[#e50914] text-white rounded font-medium whitespace-nowrap transition-colors duration-200 hover:bg-[#f40612]">
          Search
        </button>
      </form>

      {error && <div className="">{error}</div>}

      {loading ? (
        <div className="">Loading...</div>
      ) : (
        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6 p-4 w-full box-border">
          {movieList.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
