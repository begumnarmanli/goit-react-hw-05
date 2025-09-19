import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieReviews } from "../../api/tmdbApi";
import styles from "./MovieReviews.module.css";

function MovieReviews() {
  const { movieId } = useParams();
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const fetchReviews = async () => {
      const results = await getMovieReviews(movieId);
      setReviews(results);
    };
    fetchReviews();
  }, [movieId]);

  if (!reviews || reviews.length === 0) return <p>No reviews available.</p>;

  return (
    <ul className={styles.reviewList}>
      {reviews.map((review) => (
        <li key={review.id} className={styles.reviewItem}>
          <p className={styles.reviewAuthor}>{review.author}:</p>
          <p>{review.content.slice(0, 300)}...</p>
        </li>
      ))}
    </ul>
  );
}

export default MovieReviews;
