import { useNavigate } from "react-router-dom";
import MusicCard from "../components/MusicCard";
import { getAllReviewsSorted } from "../data/reviews";
import "../css/AllReviews.css";

function AllReviews() {
  const navigate = useNavigate();

  const allReviews = getAllReviewsSorted();

  const handleAlbumClick = (albumId) => {
    navigate(`/review/${albumId}`);
  };

  return (
    <div className="all-reviews-page">
      <div className="reviews-gallery">
        {allReviews.map((review) => (
          <MusicCard
            key={review.albumId}
            albumId={review.albumId}
            onClick={() => handleAlbumClick(review.albumId)}
          />
        ))}
      </div>
    </div>
  );
}

export default AllReviews;
