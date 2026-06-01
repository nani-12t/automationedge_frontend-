import { useState } from "react";
import matchesData from "../data/matchesData";
import { useTheme } from "../context/ThemeContext";
import "./Schedule.css";

function Schedule() {
  const { isDarkMode } = useTheme();
  const [filter, setFilter] = useState("all");

  const filteredMatches = matchesData.filter((match) => {
    if (filter === "all") return true;
    return match.status === filter;
  });

  return (
    <div className={`schedule-page ${isDarkMode ? "dark" : "light"}`}>
      <div className="schedule-header">
        <h1><i className="fa-solid fa-calendar-days"></i> Match Schedule</h1>
        <p>IPL 2025 — All Matches</p>
      </div>

      <div className="filter-tabs">
        <button
          className={`filter-tab ${filter === "all" ? "active" : ""}`}
          onClick={() => setFilter("all")}
        >
          All Matches ({matchesData.length})
        </button>
        <button
          className={`filter-tab ${filter === "upcoming" ? "active" : ""}`}
          onClick={() => setFilter("upcoming")}
        >
          Upcoming ({matchesData.filter((m) => m.status === "upcoming").length})
        </button>
        <button
          className={`filter-tab ${filter === "completed" ? "active" : ""}`}
          onClick={() => setFilter("completed")}
        >
          Completed ({matchesData.filter((m) => m.status === "completed").length})
        </button>
      </div>

      <div className="matches-list">
        {filteredMatches.map((match) => (
          <div key={match.id} className={`match-card ${match.status === "upcoming" ? "upcoming-match" : "completed-match"}`}>
            
            <div className="match-top-bar">
              <span className={`status-badge ${match.status}`}>
                {match.status === "upcoming" ? (
                  <><i className="fa-regular fa-clock" style={{ marginRight: "6px" }}></i> UPCOMING</>
                ) : (
                  <><i className="fa-solid fa-circle-check" style={{ marginRight: "6px" }}></i> COMPLETED</>
                )}
              </span>
              <span className="match-date">{match.date} | {match.time}</span>
            </div>

            <div className="match-teams">
              <div className="match-team">
                <span className="match-team-name">{match.team1}</span>
                <span className="match-team-short">{match.team1Short}</span>
                {match.team1Score && (
                  <span className="match-score">{match.team1Score}</span>
                )}
              </div>

              <div className="vs-divider">
                <span>VS</span>
              </div>

              <div className="match-team">
                <span className="match-team-name">{match.team2}</span>
                <span className="match-team-short">{match.team2Short}</span>
                {match.team2Score && (
                  <span className="match-score">{match.team2Score}</span>
                )}
              </div>
            </div>

            <div className="match-footer">
              <span className="match-venue"><i className="fa-solid fa-location-dot" style={{ marginRight: "6px" }}></i> {match.venue}</span>
              <span className="match-result">{match.result}</span>
              {match.manOfMatch && (
                <span className="man-of-match"><i className="fa-solid fa-award" style={{ marginRight: "6px" }}></i> MOM: {match.manOfMatch}</span>
              )}
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default Schedule;
