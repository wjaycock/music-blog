import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import AllReviews from "./pages/AllReviews";
import ReviewPage from "./pages/ReviewPage";
import "./css/App.css";

function App() {
  return (
    <BrowserRouter basename="/music-blog">
      <div className="App">
        <NavBar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/all-reviews" element={<AllReviews />} />
            <Route path="/review/:albumId" element={<ReviewPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
