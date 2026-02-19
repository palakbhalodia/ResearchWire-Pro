import { useLocation, useNavigate } from "react-router-dom";
import "../styles/details.css";

const PatentDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const patent = location.state?.patent;

  if (!patent) {
    return (
      <div className="details-page">
        <h2>No Patent Data Found</h2>
        <button onClick={() => navigate("/results")}>
          Back to Results
        </button>
      </div>
    );
  }

  return (
    <div className="details-page">
      <button
        className="back-btn"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <div className="details-card">
        <h1>{patent.title}</h1>

        <div className="details-meta">
          <p><strong>Publication:</strong> {patent.publication}</p>
          <p><strong>Assignee:</strong> {patent.assignee}</p>
          <p><strong>Inventor:</strong> {patent.inventor}</p>
          <p><strong>Country:</strong> {patent.country}</p>
          <p><strong>Date:</strong> {patent.date}</p>
        </div>

        <div className="details-abstract">
          <h3>Abstract</h3>
          <p>{patent.abstract}</p>
        </div>
      </div>
    </div>
  );
};

export default PatentDetails;
