import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import Dice from "./Dice";

function Home() {
    return (
        <div className="container">
            <div className="logo-container">
                <div className="logo">MADS</div>
            </div>
            <h1>MADS Studio</h1>
            <p className="tagline">The future of indie games starts here.</p>

            <div className="button-row">
                <Link to="/maddice" className="btn btn-primary">
                    🎲 MadDice
                </Link>
                <a href="mailto:contact@madsstudio.com" className="btn btn-secondary">
                    ✉️ Contact
                </a>
            </div>

            <div className="features">
                <div className="feature-card">
                    <h3>🎮 Innovative Games</h3>
                    <p>Creating unique gaming experiences</p>
                </div>
                <div className="feature-card">
                    <h3>🚀 Cutting Edge</h3>
                    <p>Using the latest technology</p>
                </div>
                <div className="feature-card">
                    <h3>💡 Creative Vision</h3>
                    <p>Pushing boundaries in game design</p>
                </div>
            </div>
        </div>
    );
}

function MadDicePage() {
    return (
        <div className="page">
            <div className="dice-container">
                <h1>MadDice</h1>
                <p className="dice-instruction">Click the dice to roll it!</p>

                <Dice />

                <Link to="/" className="btn btn-back">
                    ⬅ Back to Home
                </Link>
            </div>
        </div>
    );
}

export default function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/maddice" element={<MadDicePage />} />
            </Routes>
        </Router>
    );
}
