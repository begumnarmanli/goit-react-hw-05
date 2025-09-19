import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieCredits } from "../../api/tmdbApi";
import styles from "./MovieCast.module.css";

function MovieCast() {
  const { movieId } = useParams();
  const [cast, setCast] = useState([]);

  useEffect(() => {
    const fetchCast = async () => {
      const castData = await getMovieCredits(movieId);
      setCast(castData);
    };
    fetchCast();
  }, [movieId]);

  if (!cast || cast.length === 0) return <p>No cast info available.</p>;

  return (
    <ul className={styles.castList}>
      {cast.map((member) => (
        <li key={member.id} className={styles.castItem}>
          <img
            src={
              member.profile_path
                ? `https://image.tmdb.org/t/p/w200${member.profile_path}`
                : "https://upload.wikimedia.org/wikipedia/commons/6/65/No-Image-Placeholder.svg"
            }
            alt={member.name}
            className={styles.castImage}
          />
          <p className={styles.castName}>
            {member.name} as {member.character}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default MovieCast;
