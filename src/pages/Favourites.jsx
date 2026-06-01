import useFavouritesStore from "../store/favouritesStore";
import { useTheme } from "../context/ThemeContext";
import "./Favourites.css";

function Favourites() {
  const { isDarkMode } = useTheme();
  const { favourites, removeFavourite } = useFavouritesStore();

  return (
    <div className={`favourites-page ${isDarkMode ? "dark" : "light"}`}>
      <div className="fav-header">
        <h1><i className="fa-solid fa-star" style={{ color: 'gold' }}></i> My Favourites</h1>
        <p>Players you have starred from team pages</p>
      </div>

      {favourites.length === 0 && (
        <div className="empty-fav">
          <span className="empty-icon"><i className="fa-regular fa-star"></i></span>
          <h3>No favourites yet!</h3>
          <p>Go to any team page and click the star button on a player to add them here.</p>
        </div>
      )}

      {favourites.length > 0 && (
        <div className="fav-count">
          {favourites.length} player{favourites.length !== 1 ? "s" : ""} in your favourites
        </div>
      )}

      <div className="fav-grid">
        {favourites.map((player) => (
          <div className="fav-card" key={player.id} style={{ borderColor: player.teamColor + "66" }}>
            <div className="fav-card-top">
              <div className="fav-player-avatar"><i className="fa-solid fa-user"></i></div>
              <div className="fav-player-info">
                <h3 className="fav-player-name">{player.name}</h3>
                <span className="fav-player-role">{player.role}</span>
                <span className="fav-player-team" style={{ color: player.teamColor }}>
                  {player.teamName}
                </span>
              </div>
              <button
                className="remove-fav-btn"
                onClick={() => removeFavourite(player.id)}
                title="Remove from favourites"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>
            <div className="fav-player-stats-section">
              <div className="career-summary-mini">
                <span className="summary-title">Career Stats</span>
                <div className="fav-player-stats">
                  <div className="fav-stat">
                    <span className="fav-stat-label">Matches</span>
                    <span className="fav-stat-value">{player.matches}</span>
                  </div>
                  {player.runs && (
                    <div className="fav-stat">
                      <span className="fav-stat-label">Runs</span>
                      <span className="fav-stat-value">{player.runs}</span>
                    </div>
                  )}
                  {player.wickets && (
                    <div className="fav-stat">
                      <span className="fav-stat-label">Wickets</span>
                      <span className="fav-stat-value">{player.wickets}</span>
                    </div>
                  )}
                </div>
              </div>

              {player.season2025 && (
                <div className="season-stats-mini">
                  <span className="summary-title">IPL 2025 Stats</span>
                  <div className="fav-season-grid">
                    {(player.role === "Batsman" || player.role === "Wicketkeeper-Batsman" || player.role === "All-rounder") && (
                      <>
                        <div className="fav-mini-box">
                          <span className="fav-mini-val">{player.season2025.runs}</span>
                          <span className="fav-mini-lbl">Runs</span>
                        </div>
                        <div className="fav-mini-box">
                          <span className="fav-mini-val">{player.season2025.fifties}</span>
                          <span className="fav-mini-lbl">50s</span>
                        </div>
                        <div className="fav-mini-box">
                          <span className="fav-mini-val">{player.season2025.hundreds}</span>
                          <span className="fav-mini-lbl">100s</span>
                        </div>
                        {player.season2025.pom !== undefined && (
                          <div className="fav-mini-box">
                            <span className="fav-mini-val">{player.season2025.pom}</span>
                            <span className="fav-mini-lbl">POM</span>
                          </div>
                        )}
                      </>
                    )}

                    {(player.role === "Bowler" || player.role === "All-rounder") && (
                      <>
                        <div className="fav-mini-box">
                          <span className="fav-mini-val">{player.season2025.wickets}</span>
                          <span className="fav-mini-lbl">Wkts</span>
                        </div>
                        <div className="fav-mini-box">
                          <span className="fav-mini-val">{player.season2025.threeWickets}</span>
                          <span className="fav-mini-lbl">3w</span>
                        </div>
                        <div className="fav-mini-box">
                          <span className="fav-mini-val">{player.season2025.fiveWickets}</span>
                          <span className="fav-mini-lbl">5w</span>
                        </div>
                        <div className="fav-mini-box speed-mini">
                          <span className="fav-mini-val">{player.season2025.avgSpeed}</span>
                          <span className="fav-mini-lbl">Speed</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Favourites;
