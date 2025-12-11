import { useNavigate } from "react-router-dom";

function NavBar() {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="navbar-links">
        <button onClick={() => navigate("/")}>Home</button>
        <button onClick={() => navigate("/all-reviews")}>All Reviews</button>
      </div>
    </nav>
  );
}

export default NavBar;
