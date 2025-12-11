import { useState, useEffect } from "react";
import { getAlbumData } from "../services/spotifyAPI";
import "../css/MusicCard.css";

function MusicCard({ albumId, onClick }) {
  const [albumData, setAlbumData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);

        const data = await getAlbumData(albumId);

        setAlbumData(data);
        setLoading(false);
      } catch (err) {
        setError("Failed to load album");
        setLoading(false);
      }
    }

    fetchData();
  }, [albumId]);

  if (loading) {
    return (
      <div className="music-card loading">
        <p>Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="music-card error">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="music-card" onClick={onClick}>
      <img
        src={albumData.albumArt}
        alt={`${albumData.albumName} by ${albumData.artistName}`}
        className="album-art"
      />
      <div className="album-info">
        <p className="album-name">
          <strong>{albumData.albumName}</strong>
        </p>
        <p className="artist-name">{albumData.artistName}</p>
      </div>
    </div>
  );
}

export default MusicCard;
