import { searchMovies } from "../../api/tmdbApi";
import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import SearchBar from "../../components/SearchBar/SearchBar";
import MovieList from "../../components/MovieList/MovieList";
import styles from "./MoviesPages.module.css";

function MoviesPage() {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("query") || "";

  const handleSearchSubmit = (searchValue) => {
    setSearchParams({ query: searchValue });
    setMovies([]);
  };

  useEffect(() => {
    if (!query.trim()) return;

    const fetchSearchedMovies = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const results = await searchMovies(query);
        setMovies(results);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSearchedMovies();
  }, [query]);

  return (
    <div className={styles.container}>
      <SearchBar onSearch={handleSearchSubmit} />
      {isLoading && <p className={styles.loading}>Searching...</p>}
      {error && <p className={styles.error}>Error: {error}</p>}
      {movies.length > 0 && <MovieList movies={movies} />}
    </div>
  );
}

export default MoviesPage;
