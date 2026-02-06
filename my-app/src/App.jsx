import { BrowserRouter as Router, Routes, Route } from "react-router-dom"; 
import './css/App.css';
import Home from './pages/Home';
import Favorite from './pages/Favorites';
import NavBar from "./assets/components/NavBar";

function App() {
  return (
    <Router>
      <NavBar />   {/* ✅ inside Router, so Link works */}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favorite />} /> 
        </Routes>
      </main>

    </Router>
  );
}

export default App;
