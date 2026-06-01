import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import teamsData from "../data/teamsData";
import useFavouritesStore from "../store/favouritesStore";
import { useTheme } from "../context/ThemeContext";
import "./TeamDetail.css";

function TeamDetail() {
  const { id } = useParams();
  const { isDarkMode } = useTheme();
  const [roleFilter, setRoleFilter] = useState("All");

  const team = teamsData.find((t) => t.id === parseInt(id));

  const { favourites, addFavourite, removeFavourite } = useFavouritesStore();

  if (!team) {
    return (
      <div className="not-found">
        <h2>Team not found!</h2>
        <Link to="/teams">Go back to teams</Link>
      </div>
    );
  }

  function handleFavouriteClick(player) {
    const alreadyFav = favourites.find((p) => p.id === player.id);
    if (alreadyFav) {
      removeFavourite(player.id);
    } else {
      addFavourite({ ...player, teamName: team.name, teamColor: team.color });
    }
  }

  const filteredPlayers = team.players.filter((player) => {
    if (roleFilter === "All") return true;
    if (roleFilter === "Batsman") return player.role === "Batsman" || player.role === "Wicketkeeper-Batsman";
    if (roleFilter === "Bowler") return player.role === "Bowler";
    if (roleFilter === "All-rounder") return player.role === "All-rounder";
    if (roleFilter === "Wicketkeeper") return player.role === "Wicketkeeper-Batsman";
    return true;
  });

  return (
    <div className={`team-detail-page ${isDarkMode ? "dark" : "light"}`}>

      <Link to="/teams" className="back-link"><i className="fa-solid fa-arrow-left"></i> Back to Teams</Link>

      <div className="team-detail-header" style={{ borderColor: team.color }}>
        <div className="team-detail-logo-circle" style={{ backgroundColor: team.color }}>
          <i className="fa-solid fa-shirt"></i>
        </div>
        <div className="team-detail-info">
          <h1 style={{ color: team.color }}>{team.name}</h1>
          <p className="team-detail-short">{team.shortName}</p>
          <div className="team-detail-meta">
            <div className="meta-item">
              <span className="meta-label">Captain</span>
              <span className="meta-value">{team.captain}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Home Ground</span>
              <span className="meta-value">{team.homeGround}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">IPL Titles</span>
              <span className="meta-value">{team.titles} <i className="fa-solid fa-trophy"></i></span>
            </div>
          </div>
        </div>
      </div>

      <div className="players-section">
        <h2>Squad Players</h2>
        <p className="players-hint">Click <i className="fa-solid fa-star" style={{ color: 'gold' }}></i> to add player to your favourites</p>

        <div className="role-filters">
          {[
            { id: "All", label: "All Squad" },
            { id: "Batsman", label: "Batsmen" },
            { id: "Bowler", label: "Bowlers" },
            { id: "All-rounder", label: "All-Rounders" },
            { id: "Wicketkeeper", label: "Wicketkeepers" }
          ].map((item) => (
            <button
              key={item.id}
              className={`filter-btn ${roleFilter === item.id ? "active" : ""}`}
              onClick={() => setRoleFilter(item.id)}
              style={{
                borderColor: roleFilter === item.id ? team.color : "",
                backgroundColor: roleFilter === item.id ? team.color + "22" : "",
                color: roleFilter === item.id ? team.color : ""
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="players-grid">
          {filteredPlayers.map((player) => {
            const isFav = favourites.find((p) => p.id === player.id);
            return (
              <div className="player-card" key={player.id} style={{ borderColor: team.color + "55" }}>
                <div className="player-top">
                  <div className="player-avatar"><i className="fa-solid fa-user"></i></div>
                  <div className="player-info">
                    <h3 className="player-name">{player.name}</h3>
                    <span className="player-role">{player.role}</span>
                  </div>
                  <button
                    className={`fav-btn ${isFav ? "fav-active" : ""}`}
                    onClick={() => handleFavouriteClick(player)}
                    title={isFav ? "Remove from favourites" : "Add to favourites"}
                  >
                    {isFav ? <i className="fa-solid fa-star" style={{ color: 'gold' }}></i> : <i className="fa-regular fa-star"></i>}
                  </button>
                </div>

                <div className="career-summary">
                  <span className="career-title">Career Stats:</span>
                  <div className="player-stats">
                    <span className="stat-pill">Matches: {player.matches}</span>
                    {player.runs && <span className="stat-pill">Runs: {player.runs}</span>}
                    {player.wickets && <span className="stat-pill">Wickets: {player.wickets}</span>}
                  </div>
                </div>

                {player.season2025 && (
                  <div className="season-stats-container">
                    <h4 className="season-title">IPL 2025 Season Stats</h4>
                    <div className="season-stats-grid">
                      {(player.role === "Batsman" || player.role === "Wicketkeeper-Batsman" || player.role === "All-rounder") && (
                        <>
                          <div className="stat-box">
                            <span className="stat-box-val">{player.season2025.runs}</span>
                            <span className="stat-box-lbl">Runs</span>
                          </div>
                          <div className="stat-box">
                            <span className="stat-box-val">{player.season2025.fifties}</span>
                            <span className="stat-box-lbl">50s</span>
                          </div>
                          <div className="stat-box">
                            <span className="stat-box-val">{player.season2025.hundreds}</span>
                            <span className="stat-box-lbl">100s</span>
                          </div>
                          {player.season2025.pom !== undefined && (
                            <div className="stat-box">
                              <span className="stat-box-val">{player.season2025.pom}</span>
                              <span className="stat-box-lbl">POM</span>
                            </div>
                          )}
                        </>
                      )}

                      {(player.role === "Bowler" || player.role === "All-rounder") && (
                        <>
                          <div className="stat-box">
                            <span className="stat-box-val">{player.season2025.wickets}</span>
                            <span className="stat-box-lbl">Wickets</span>
                          </div>
                          <div className="stat-box">
                            <span className="stat-box-val">{player.season2025.threeWickets}</span>
                            <span className="stat-box-lbl">3w</span>
                          </div>
                          <div className="stat-box">
                            <span className="stat-box-val">{player.season2025.fiveWickets}</span>
                            <span className="stat-box-lbl">5w</span>
                          </div>
                          <div className="stat-box speed-box">
                            <span className="stat-box-val speed">{player.season2025.avgSpeed}</span>
                            <span className="stat-box-lbl">Avg Speed</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}

export default TeamDetail;
