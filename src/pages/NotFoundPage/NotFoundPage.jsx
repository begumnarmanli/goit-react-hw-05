import React from "react";
import styles from "./NotFoundPages.module.css";

function NotFoundPage() {
  return (
    <div className={styles.notFoundContainer}>
      <h1 className={styles.notFoundTitle}>404 - Page Not Found</h1>
      <p className={styles.notFoundMessage}>
        Sorry, the page you are looking for does not exist.
      </p>
    </div>
  );
}

export default NotFoundPage;
