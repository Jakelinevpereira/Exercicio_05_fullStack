// src/pages/MovieDetails.jsx

import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import Loading from '../components/Loading';
import Error from '../components/Error';
import '../styles/MovieDetails.css';

const API_KEY = "adf1edea50a0a141b962b6ae2904c70e";
const BASE_URL = "https://api.themoviedb.org/3/movie";
const IMAGE_URL = "https://image.tmdb.org/t/p/w500";
const PLACEHOLDER_IMAGE = "https://placehold.co/500x750/gray/white?text=Sem+Imagem";

function MovieDetails() {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [credits, setCredits] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchMovieDetails = async () => {
            try {
                // 1. Busca os detalhes do filme
                const movieResponse = await axios.get(`${BASE_URL}/${id}`, {
                    params: {
                        api_key: API_KEY,
                        language: 'pt-BR'
                    }
                });
                setMovie(movieResponse.data);

                // 2. Busca os créditos (elenco e equipe)
                const creditsResponse = await axios.get(`${BASE_URL}/${id}/credits`, {
                    params: {
                        api_key: API_KEY
                    }
                });
                setCredits(creditsResponse.data);

            } catch (err) {
                setError("Falha ao carregar os detalhes do filme.");
            } finally {
                setIsLoading(false);
            }
        };

        fetchMovieDetails();
    }, [id]);

    const getDirector = () => {
        if (!credits || !credits.crew) return "Não informado";
        const director = credits.crew.find(member => member.job === 'Director');
        return director ? director.name : "Não informado";
    };

    const getCast = () => {
        if (!credits || !credits.cast) return "Não informado";
        const mainCast = credits.cast.slice(0, 5).map(member => member.name);
        return mainCast.join(', ') || "Não informado";
    };

    if (isLoading) {
        return <Loading />;
    }

    if (error) {
        return <Error message={error} />;
    }

    if (!movie) {
        return <Error message="Filme não encontrado." />;
    }

    const posterUrl = movie.poster_path 
      ? `${IMAGE_URL}${movie.poster_path}` 
      : PLACEHOLDER_IMAGE;

    return (
        <div className="movie-details">
            <h1>{movie.title}</h1>
            <div className="details-content">
                <img 
                    src={posterUrl} 
                    alt={movie.title} 
                    className="movie-poster" 
                />
                <div className="details-info">
                    <h2>Sinopse</h2>
                    <p>{movie.overview || "Sinopse não disponível."}</p>
                    <p><strong>Diretor:</strong> {getDirector()}</p>
                    <p><strong>Elenco Principal:</strong> {getCast()}</p>
                    <p><strong>Avaliação:</strong> <span className="rating">{movie.vote_average.toFixed(1)} / 10</span></p>
                    <p><strong>Lançamento:</strong> {movie.release_date}</p>
                </div>
            </div>
            <Link to="/" className="back-button">Voltar para a Busca</Link>
        </div>
    );
}

export default MovieDetails;