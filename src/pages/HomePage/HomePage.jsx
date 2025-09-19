import { fetchTrendingMovies } from "../../api/tmdbApi.js";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./HomePage.module.css";
import MovieList from "../../components/MovieList/MovieList.jsx";

function HomePage() {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const getTrendingMovies = async () => {
      try {
        setIsLoading(true);
        const trending = await fetchTrendingMovies();
        setMovies(trending);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };
    getTrendingMovies();
  }, []);

  return (
    <div>
      <h1 className={styles.title}>Trending Today</h1>
      {isLoading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      {movies.length > 0 && <MovieList movies={movies} />}
      <ul className={styles.movieList}>
        {movies.map((movie) => (
          <li key={movie.id} className={styles.movieItem}>
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              className={styles.movieImage}
              onClick={() => navigate(`/movies/${movie.id}`)}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
export default HomePage;
