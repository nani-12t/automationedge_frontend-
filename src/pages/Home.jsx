import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import "./Home.css";

function Home() {
  const { isDarkMode } = useTheme();

  return (
    <div className={`home-page ${isDarkMode ? "dark" : "light"}`}>

      <div className="hero-section">
        <div className="ipl-logo-big"><i className="fa-solid fa-baseball-bat-ball"></i></div>
        <h1 className="hero-title">IPL 2025</h1>
        <p className="hero-subtitle">Indian Premier League — The World's Greatest Cricket Tournament</p>
        <p className="hero-desc">
          The IPL (Indian Premier League) is a professional Twenty20 cricket league in India.
          It was founded by the Board of Control for Cricket in India (BCCI) in 2008.
          Every year, 8 teams from across India compete for the coveted IPL trophy.
        </p>
        <div className="hero-buttons">
          <Link to="/teams" className="btn-primary">View All Teams</Link>
          <Link to="/schedule" className="btn-secondary">Match Schedule</Link>
        </div>
      </div>

      <div className="stats-section">
        <h2>IPL Quick Stats</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-number">17</span>
            <span className="stat-label">Seasons Played</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">8</span>
            <span className="stat-label">Teams in 2025</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">74</span>
            <span className="stat-label">Matches Per Season</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">5</span>
            <span className="stat-label">MI & CSK Titles</span>
          </div>
        </div>
      </div>

      <div className="about-section">
        <h2>About IPL</h2>
        <div className="about-grid">
          <div className="about-card">
            <span className="about-icon"><i className="fa-solid fa-trophy"></i></span>
            <h3>Tournament Format</h3>
            <p>
              Each team plays 14 league matches. Top 4 teams qualify for playoffs.
              The format includes Qualifier 1, Eliminator, Qualifier 2 and the Grand Final.
            </p>
          </div>
          <div className="about-card">
            <span className="about-icon"><i className="fa-solid fa-globe"></i></span>
            <h3>World Class Players</h3>
            <p>
              IPL features the best cricket players from around the world.
              International stars from Australia, England, West Indies, South Africa play here.
            </p>
          </div>
          <div className="about-card">
            <span className="about-icon"><i className="fa-solid fa-money-bill-wave"></i></span>
            <h3>Mega Auction</h3>
            <p>
              Players are bought by teams in an auction. The highest bid ever was
              Sam Curran at 18.5 Crore INR in 2023 IPL auction.
            </p>
          </div>
          <div className="about-card">
            <span className="about-icon"><i className="fa-solid fa-tv"></i></span>
            <h3>Massive Viewership</h3>
            <p>
              IPL is watched by 500+ million viewers globally. It is one of the
              most watched sporting leagues in the entire world.
            </p>
          </div>
        </div>
      </div>

      <div className="quicklinks-section">
        <h2>Explore More</h2>
        <div className="quicklinks-grid">
          <Link to="/points-table" className="quicklink-card">
            <span><i className="fa-solid fa-chart-simple"></i></span>
            <span>Points Table</span>
          </Link>
          <Link to="/teams" className="quicklink-card">
            <span><i className="fa-solid fa-shirt"></i></span>
            <span>All Teams</span>
          </Link>
          <Link to="/schedule" className="quicklink-card">
            <span><i className="fa-solid fa-calendar-days"></i></span>
            <span>Match Schedule</span>
          </Link>
          <Link to="/favourites" className="quicklink-card">
            <span><i className="fa-solid fa-star"></i></span>
            <span>My Favourites</span>
          </Link>
        </div>
      </div>

    </div>
  );
}

export default Home;
