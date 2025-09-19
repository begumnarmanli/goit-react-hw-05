import { Link, useLocation } from "react-router-dom";
import styles from "./MovieList.module.css";

function MovieList({ movies }) {
  const location = useLocation();

  return (
    <ul className={styles.movieList}>
      {movies.map((movie) => {
        const imageUrl = movie.poster_path
          ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
          : "https://upload.wikimedia.org/wikipedia/commons/6/65/No-Image-Placeholder.svg";

        return (
          <li key={movie.id} className={styles.movieItem}>
            <Link to={`/movies/${movie.id}`} state={{ from: location }}>
              <img
                src={imageUrl}
                alt={movie.title}
                className={styles.moviePoster}
              />
              <p className={styles.movieTitle}>{movie.title}</p>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default MovieList;
