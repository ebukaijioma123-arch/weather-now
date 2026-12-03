import { useState } from "react";

export default function SearchForm({ onSearch, disabled }) {
  const [value, setValue] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const query = value.trim();
    if (!query) return;
    onSearch(query);
  }

  return (
    <form className="search" onSubmit={handleSubmit}>
      <label htmlFor="city" className="visually-hidden">
        City name
      </label>
      <input
        id="city"
        type="text"
        placeholder="Search for a city…"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        autoComplete="off"
      />
      <button type="submit" disabled={disabled || !value.trim()}>
        Search
      </button>
    </form>
  );
}