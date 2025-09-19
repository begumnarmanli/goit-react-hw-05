import React from "react";
import { Link } from "react-router-dom";
import style from "./Header.module.css";

function Header() {
  return (
    <header className={style.header}>
      <nav className={style.nav}>
        <Link to="/" className={style.navLink}>
          Home
        </Link>
        <Link to="/movies" className={style.navLink}>
          Movies
        </Link>
      </nav>
    </header>
  );
}

export default Header;
