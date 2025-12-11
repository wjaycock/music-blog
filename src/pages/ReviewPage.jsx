import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getAlbumData } from "../services/spotifyAPI";
import { getReviewByAlbumId } from "../data/reviews";
import MusicCard from "../components/MusicCard";
import "../css/ReviewPage.css";

function ReviewPage() {
  const { albumId } = useParams();
  const navigate = useNavigate();

  const [albumData, setAlbumData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const review = getReviewByAlbumId(albumId);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const data = await getAlbumData(albumId);
        setAlbumData(data);
        setLoading(false);
      } catch (err) {
        setError("Failed to load albym data");
        setLoading(false);
      }
    }
    fetchData();
  }, [albumId]);

  if (!review) {
    return (
      <div className="review-page">
        <div className="review-not-found">
          <h1>Review Not Found</h1>
          <p>Sorry, we couldn't find a review for this album.</p>
          <button onClick={() => navigate("/")}>Go Home</button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="review-page loading">
        <p>Loading album information...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="review-page error">
        <p>{error}</p>
        <button onClick={() => navigate("/")}>Go Home</button>
      </div>
    );
  }

  return (
    <div className="review-page">
      <div className="review-card-container">
        <MusicCard albumId={albumId} onClick={() => {}} />
      </div>

      <div className="review-content-container">
        <div className="review-rating-section">
          <p className="rating-display">{review.rating}</p>
        </div>

        <div className="review-text-section">
          <div className="review-text">
            {review.reviewText
              .split("\n")
              .map(
                (paragraph, index) =>
                  paragraph.trim() && <p key={index}>{paragraph.trim()}</p>
              )}
          </div>
        </div>

        {review.keyTracks && review.keyTracks.length > 0 && (
          <div className="key-tracks-section">
            <h3>Key Tracks:</h3>
            <ul>
              {review.keyTracks.map((track, index) => (
                <li key={index}>{track}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="review-date">
          <p>Reviewed on {new Date(review.reviewDate).toLocaleDateString()}</p>
        </div>
      </div>
    </div>
  );
}

export default ReviewPage;
