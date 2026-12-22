
import "./Navi.css";

export default function Navi() {
    return (
        <nav className="navbar">
            <div className="logo">
                <span className="logo-icon">🎾</span>
                <h2>Tennis Club</h2>
            </div>

            <div className="menu">
                <a href="#home">Home</a>
                <a href="#about">About</a>
                <a href="#programs">Programs</a>
                <a href="#contact">Contact</a>
            </div>
        </nav>
    )
}
