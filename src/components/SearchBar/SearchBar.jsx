import React, { useState } from "react";
import style from "./SearchBar.module.css";

function SearchBar({ onSearch }) {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim() === "") return;
    onSearch(inputValue.trim());
    setInputValue("");
  };

  return (
    <form onSubmit={handleSubmit} className={style.searchForm}>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Search movies..."
        className={style.searchInput}
      />
      <button type="submit" className={style.searchButton}>
        Search
      </button>
    </form>
  );
}

export default SearchBar;
