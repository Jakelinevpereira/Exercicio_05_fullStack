import React, { useState, useEffect } from 'react';
import axios from 'axios';
import MovieCard from '../components/MovieCard';
import Loading from '../components/Loading';
import Error from '../components/Error';
import useLocalStorage from '../hooks/UseLocalStorage';
import '../styles/SearchPage.css';

// Usando a chave da API diretamente para garantir que funcione
const API_KEY = "adf1edea50a0a141b962b6ae2904c70e";

function SearchPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [movies, setMovies] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [favorites, setFavorites] = useLocalStorage('movie-favorites', []);

    const fetchMovies = async () => {
        if (!searchTerm) {
            setMovies([]);
            setTotalPages(1); // Reseta o total de páginas ao limpar a busca
            return;
        }
        setIsLoading(true);
        setError(null);
        try {
            const response = await axios.get(`https://api.themoviedb.org/3/search/movie`, {
                params: {
                    api_key: API_KEY,
                    query: searchTerm,
                    page: page,
                    language: 'pt-BR'
                }
            });

            if (response.data.results.length === 0) {
                setError("Nenhum filme encontrado.");
                setMovies([]);
                setTotalPages(1);
            } else {
                setMovies(response.data.results);
                setTotalPages(response.data.total_pages);
            }
        } catch (err) {
            setError('Falha ao buscar filmes. Tente novamente mais tarde.');
            setMovies([]);
            setTotalPages(1);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchMovies();
    }, [searchTerm, page]);

    const handlePageChange = (newPage) => {
        if (newPage > 0 && newPage <= totalPages) {
            setPage(newPage);
        }
    };

    const handleToggleFavorite = (movie) => {
        const isFavorite = favorites.some((favMovie) => favMovie.id === movie.id);
        if (isFavorite) {
            setFavorites(favorites.filter((favMovie) => favMovie.id !== movie.id));
        } else {
            setFavorites([...favorites, movie]);
        }
    };

    return (
        <div className="search-page">
            <h1>Busca de Filmes</h1>
            <input
                type="text"
                placeholder="Digite um filme..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />

            {isLoading && <Loading />}
            {error && <Error message={error} />}

            {/* Renderiza a mensagem de "não encontrado" apenas quando não há filmes
            e não está carregando ou com erro */}
            {!isLoading && !error && movies.length === 0 && searchTerm && (
                <div className="no-movies-found">
                    <p>Nenhum filme encontrado para "{searchTerm}".</p>
                </div>
            )}

            <div className="movie-list">
                {movies.map((movie) => (
                    <MovieCard 
                        key={movie.id} 
                        movie={movie} 
                        onToggleFavorite={handleToggleFavorite}
                        isFavorite={favorites.some((fav) => fav.id === movie.id)}
                    />
                ))}
            </div>

            {/* Oculta a paginação se não houver filmes para exibir */}
            {movies.length > 0 && (
                <div className="pagination">
                    <button onClick={() => handlePageChange(page - 1)} disabled={page === 1}>
                        Anterior
                    </button>
                    <span>Página {page} de {totalPages}</span>
                    <button onClick={() => handlePageChange(page + 1)} disabled={page >= totalPages}>
                        Próxima
                    </button>
                </div>
            )}
        </div>
    );
}

export default SearchPage;