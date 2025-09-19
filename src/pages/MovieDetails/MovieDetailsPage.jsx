import { getMovieDetails } from "../../api/tmdbApi";
import React, { useEffect, useState, Suspense } from "react";
import { useParams, Link, Outlet, useLocation } from "react-router-dom";
import style from "./MovieDetails.module.css";
import BackLink from "../../components/BackLink/BackLink";

function MovieDetailsPage() {
  const { movieId } = useParams();
  const location = useLocation(); // burayı ekledik

  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setError(null);

    const getDetails = async () => {
      setIsLoading(true);
      try {
        const details = await getMovieDetails(movieId);
        setMovie(details);
      } catch (error) {
        console.error("Movie details not found:", error);
        setError(error.message || "An unexpected error occurred.");
      } finally {
        setIsLoading(false);
      }
    };

    if (movieId) {
      getDetails();
    }
  }, [movieId]);

  const imageUrl = movie?.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/No-Image-Placeholder.svg/1024px-No-Image-Placeholder.svg.png";

  return (
    <div className={style.details}>
      <BackLink />

      {isLoading && <p>Loading details...</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}
      {!isLoading && !error && movie && (
        <>
          <div className={style.detailsContainer}>
            <img
              src={imageUrl}
              alt={movie.title}
              className={style.moviePoster}
            />
            <div className={style.detailsWrapper}>
              <h2 className={style.movieTitle}>{movie.title}</h2>
              <p className={style.detailsText}>{movie.overview}</p>
              <p className={style.detailsText}>
                <strong>Score:</strong> {movie.vote_average}
              </p>
              {movie.genres && movie.genres.length > 0 && (
                <div className={style.detailsText}>
                  <strong>Genres: </strong>
                  {movie.genres.map((genre) => genre.name).join(", ")}
                </div>
              )}
            </div>
          </div>
          <div className={style.additionalInfo}>
            <h2>Additional Information</h2>
            <ul className={style.additionalInfoList}>
              <li>
                <Link
                  to="cast"
                  state={{ from: location.state?.from || "/" }}
                  className={style.additionalInfoText}
                >
                  Cast
                </Link>
              </li>
              <li>
                <Link
                  to="reviews"
                  state={{ from: location.state?.from || "/" }}
                  className={style.additionalInfoText}
                >
                  Reviews
                </Link>
              </li>
            </ul>
            <Suspense fallback={<div>Loading section...</div>}>
              <Outlet />
            </Suspense>
          </div>
        </>
      )}
    </div>
  );
}

export default MovieDetailsPage;
