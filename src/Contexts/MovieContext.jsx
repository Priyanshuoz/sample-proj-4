import {useState, useEffect, useContext, createContext} from 'react';

const MovieContext = createContext();

export const useMovieContext = () => useContext(MovieContext);

export const MovieProvider = ({children}) => {
    const [favourites, setFavourites] = useState([]);

    useEffect(() => {
        const storeFavs = localStorage.getItem("favourites");

        if(storeFavs) setFavourites(JSON.parse(storeFavs));
    },[])

    useEffect(() => {
        localStorage.setItem('favourites', JSON.stringify(favourites));
    },[favourites])

    const addToFavourites = (movie) => {
        setFavourites(prev => [...prev, movie]);
    }

    const removeFromFavourites = (movieId) => {
        setFavourites(prev => prev.filter(movie => movie.id !== movieId));
    }

    const isFavourite = (movieId) =>{
        return favourites.some(movie => movie.id === movieId);
    }

    const value = {
        favourites,
        addToFavourites,
        removeFromFavourites,
        isFavourite
    }

    return <MovieContext.Provider value={value}>
        {children}
    </MovieContext.Provider>
}