import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/search.css";

const SearchPage = () => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (!query.trim()) return;

    navigate("/results", {
      state: { query },
    });
  };

  return (
    <div className="search-page fade-in">
      <div className="search-box card">
        <h1>Patent Intelligence Search</h1>
        <p className="subtitle">
          Discover relevant patents using AI-powered filtering.
        </p>

        <input
          type="text"
          placeholder="Enter keywords, publication number, assignee..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button className="btn btn-primary" onClick={handleSearch}>
          Run Search
        </button>
      </div>
    </div>
  );
};

export default SearchPage;
