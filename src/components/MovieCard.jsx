import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/MovieCard.css';

const formatarData = (dataISO) => {
  if (!dataISO) return "Data desconhecida";
  const [ano, mes, dia] = dataISO.split("-");
  return `${dia}/${mes}/${ano}`;
};

function MovieCard({ movie, onToggleFavorite, isFavorite }) {
  const posterUrl = movie.poster_path 
  ? `https://image.tmdb.org/t/p/w200${movie.poster_path}` 
  : 'https://placehold.co/200x300/gray/white?text=Sem+Imagem';

  return (
    <div className="movie-card">
      <img src={posterUrl} alt={`Poster de ${movie.title}`} />
      <h3>{movie.title}</h3>
      <p>Lançamento: 📅 {formatarData(movie.release_date)}</p>
      <div className="card-actions">
        <Link to={`/movie/${movie.id}`}>Ver detalhes</Link>
        <button onClick={() => onToggleFavorite(movie)}>
          {isFavorite ? '❤️ Favorito' : '🤍 Adicionar'}
        </button>
      </div>
    </div>
  );
}

export default MovieCard;