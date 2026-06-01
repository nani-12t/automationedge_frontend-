import { useState } from "react";
import { Link } from "react-router-dom";
import teamsData from "../data/teamsData";
import { useTheme } from "../context/ThemeContext";
import "./Teams.css";

function Teams() {
  const { isDarkMode } = useTheme();
  const [searchText, setSearchText] = useState("");

  const filteredTeams = teamsData.filter((team) => {
    return team.name.toLowerCase().includes(searchText.toLowerCase());
  });

  return (
    <div className={`teams-page ${isDarkMode ? "dark" : "light"}`}>
      <div className="teams-header">
        <h1>IPL 2025 Teams</h1>
        <p>All 8 teams competing in IPL 2025 season</p>

        <input
          type="text"
          className="search-bar"
          placeholder="Search team name..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </div>

      <div className="teams-grid">
        {filteredTeams.map((team) => (
          <Link to={`/teams/${team.id}`} key={team.id} className="team-card" style={{ borderColor: team.color }}>
            <div className="team-logo-circle" style={{ backgroundColor: team.color }}>
              <i className="fa-solid fa-shirt"></i>
            </div>
            <div className="team-info">
              <h2 className="team-name" style={{ color: team.color }}>{team.name}</h2>
              <p className="team-short">{team.shortName}</p>
              <div className="team-details">
                <span className="detail-item">
                  <strong>Captain:</strong> {team.captain}
                </span>
                <span className="detail-item">
                  <strong>Titles:</strong> {team.titles} <i className="fa-solid fa-trophy"></i>
                </span>
                <span className="detail-item">
                  <strong>Ground:</strong> {team.homeGround}
                </span>
              </div>
            </div>
            <div className="team-card-footer">
              <span>View Players <i className="fa-solid fa-arrow-right"></i></span>
            </div>
          </Link>
        ))}
      </div>

      {filteredTeams.length === 0 && (
        <div className="no-results">
          <p>No teams found for "{searchText}"</p>
        </div>
      )}
    </div>
  );
}

export default Teams;
