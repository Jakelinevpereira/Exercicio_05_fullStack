import React from 'react';
import MovieCard from '../components/MovieCard';
import useLocalStorage from '../hooks/UseLocalStorage';
import '../styles/Favorites.css';

function Favorites() {
  const [favorites, setFavorites] = useLocalStorage('movie-favorites', []);

  const handleToggleFavorite = (movie) => {
    setFavorites(favorites.filter((favMovie) => favMovie.id !== movie.id));
  };

  return (
    <div className="favorites-page">
      <h1>Meus Filmes Favoritos</h1>
      {favorites.length === 0 ? (
        <p>Você ainda não tem filmes favoritos.</p>
      ) : (
        <div className="movie-list">
          {favorites.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onToggleFavorite={handleToggleFavorite}
              isFavorite={true}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;