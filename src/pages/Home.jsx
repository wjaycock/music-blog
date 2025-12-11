import { useNavigate } from "react-router-dom";
import MusicCard from "../components/MusicCard";
import { getSpotlightReviews } from "../data/reviews";
import "../css/Home.css";

function Home() {
  const navigate = useNavigate();

  const spotlightReviews = getSpotlightReviews();

  const handleAlbumClick = (albumId) => {
    navigate(`/review/${albumId}`);
  };

  return (
    <div className="home-page">
      <div className="home-intro">
        <p>
          Welcome to the music corner. I intend these reviews to be authentic,
          novel, and critical. Thank you for stopping by.
        </p>
      </div>
      <section className="spotlight-section">
        <div className="spotlight-grid">
          {spotlightReviews.map((review) => (
            <MusicCard
              key={review.albumId}
              albumId={review.albumId}
              onClick={() => handleAlbumClick(review.albumId)}
            />
          ))}
        </div>
      </section>

      <div className="view-all-link">
        <button onClick={() => navigate("/all-reviews")}>
          See All Reviews →
        </button>
      </div>
    </div>
  );
}

export default Home;
