import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { saveHistory, saveProject } from "../utils/storage";
import "../styles/results.css";

const Results = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const query = location.state?.query;

    const [loading, setLoading] = useState(true);
    const [results, setResults] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);

    const resultsPerPage = 4;

    // 🔥 Simulate API call
    useEffect(() => {
        setLoading(true);
        setCurrentPage(1); // Reset pagination when query changes

        const timer = setTimeout(() => {
            const mockData = [
                {
                    id: 1,
                    title: "AI Based Patent Search System",
                    publication: "US20240011111A1",
                    assignee: "Tech Corp",
                    date: "2024-01-01",
                },
                {
                    id: 2,
                    title: "Deep Learning Classification Engine",
                    publication: "US20240022222A1",
                    assignee: "AI Labs",
                    date: "2023-12-12",
                },
                {
                    id: 3,
                    title: "Patent Text Processing Model",
                    publication: "US20240033333A1",
                    assignee: "Research Group",
                    date: "2023-11-10",
                },
                {
                    id: 4,
                    title: "Automated Patent Filtering Tool",
                    publication: "US20240044444A1",
                    assignee: "Innovate Ltd",
                    date: "2023-10-05",
                },
                {
                    id: 5,
                    title: "Neural Network Based Retrieval",
                    publication: "US20240055555A1",
                    assignee: "NextGen AI",
                    date: "2023-09-15",
                },
            ];

            setResults(mockData);
            setLoading(false);

            // 🔥 Save to history automatically
            if (query) {
                saveHistory(query);
            }
        }, 1000);

        return () => clearTimeout(timer);
    }, [query]);

    // 🔥 Pagination Logic
    const indexOfLast = currentPage * resultsPerPage;
    const indexOfFirst = indexOfLast - resultsPerPage;
    const currentResults = results.slice(indexOfFirst, indexOfLast);
    const totalPages = Math.ceil(results.length / resultsPerPage);

    return (
        <div className="results-page fade-in">
            <h1>Search Results</h1>

            {/* Query Display */}
            <div className="results-query">
                <strong>Executed Query:</strong>
                <div className="query-preview">
                    {query || "No query found."}
                </div>
            </div>

            <button
                className="back-btn"
                onClick={() => navigate("/search")}
            >
                Modify Search
            </button>

            {/* Loading State */}
            {loading && <div className="loading">Loading results...</div>}

            {/* Empty State */}
            {!loading && results.length === 0 && (
                <div className="empty-state card">
                    <h3>No Results Found</h3>
                    <p>Try refining your search query.</p>
                </div>

            )}

            {/* Results */}
            {!loading && results.length > 0 && (
                <>
                    <div className="results-grid">
                        {currentResults.map((item) => (
                            <div key={item.id} className="result-card">
                                <h3>{item.title}</h3>
                                <p><strong>Publication:</strong> {item.publication}</p>
                                <p><strong>Assignee:</strong> {item.assignee}</p>
                                <p><strong>Date:</strong> {item.date}</p>

                                <button
                                    className="view-btn"
                                    onClick={() =>
                                        navigate(`/patent/${item.id}`, {
                                            state: { patent: item },
                                        })
                                    }
                                >
                                    View Details
                                </button>

                                <button
                                    className="save-btn"
                                    onClick={() => saveProject(query)}
                                >
                                    Save Search
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* Pagination */}
                    <div className="pagination">
                        {Array.from({ length: totalPages }, (_, i) => (
                            <button
                                key={i}
                                className={`page-btn ${currentPage === i + 1 ? "active" : ""
                                    }`}
                                onClick={() => setCurrentPage(i + 1)}
                            >
                                {i + 1}
                            </button>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default Results;
