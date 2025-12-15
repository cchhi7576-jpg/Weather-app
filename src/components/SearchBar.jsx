import React, { useState } from "react";

function SearchBar({ onSearch, loading, defaultValue }) {
  const [query, setQuery] = useState(defaultValue || "");

  function handleKeyDown(e) {
    if (e.key === "Enter") onSearch(query);
  }
  return (
    <input
      id="city-input"
      type="text"
      placeholder="Enter a City…"
      value={query}
      onChange={e => setQuery(e.target.value)}
      onKeyDown={handleKeyDown}
      disabled={loading}
      autoFocus
    />
  );
}

export default SearchBar;