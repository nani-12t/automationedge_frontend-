import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setTeams, setSearchQuery, setSortBy } from "../redux/pointsTableSlice";
import pointsTableData from "../data/pointsTableData";
import { useTheme } from "../context/ThemeContext";
import "./PointsTable.css";

function PointsTable() {
  const dispatch = useDispatch();
  const { isDarkMode } = useTheme();

  const { teams, searchQuery, sortBy } = useSelector((state) => state.pointsTable);

  useEffect(() => {
    dispatch(setTeams(pointsTableData));
  }, [dispatch]);

  let displayTeams = teams.filter((team) =>
    team.team.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (sortBy === "points") {
    displayTeams = [...displayTeams].sort((a, b) => a.points - b.points);
  } else if (sortBy === "won") {
    displayTeams = [...displayTeams].sort((a, b) => b.won - a.won);
  } else if (sortBy === "nrr") {
    displayTeams = [...displayTeams].sort((a, b) => parseFloat(b.nrr) - parseFloat(a.nrr));
  }

  return (
    <div className={`points-table-page ${isDarkMode ? "dark" : "light"}`}>
      <div className="pt-header">
        <h1><i className="fa-solid fa-chart-simple"></i> Points Table</h1>
        <p>IPL 2025 Season Standings</p>
      </div>

      <div className="pt-controls">
        <input
          type="text"
          className="search-bar"
          placeholder="Search team..."
          value={searchQuery}
          onChange={(e) => dispatch(setSearchQuery(e.target.value))}
        />
        <div className="sort-buttons">
          <span>Sort by:</span>
          <button
            className={`sort-btn ${sortBy === "points" ? "active" : ""}`}
            onClick={() => dispatch(setSortBy("points"))}
          >
            Points
          </button>
          <button
            className={`sort-btn ${sortBy === "won" ? "active" : ""}`}
            onClick={() => dispatch(setSortBy("won"))}
          >
            Wins
          </button>
          <button
            className={`sort-btn ${sortBy === "nrr" ? "active" : ""}`}
            onClick={() => dispatch(setSortBy("nrr"))}
          >
            NRR
          </button>
        </div>
      </div>

      <div className="playoffs-notice">
        <i className="fa-solid fa-circle" style={{ color: "#27ae60", marginRight: "8px", fontSize: "12px" }}></i> Top 4 teams qualify for playoffs
      </div>

      <div className="table-container">
        <table className="points-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Team</th>
              <th>P</th>
              <th>W</th>
              <th>L</th>
              <th>NRR</th>
              <th>Pts</th>
            </tr>
          </thead>
          <tbody>
            {displayTeams.map((team, index) => (
              <tr
                key={team.id}
                className={`team-row ${index < 4 ? "qualifier-row" : ""}`}
              >
                <td className="rank-cell">
                  {index < 4 ? (
                    <span className="qualifier-badge">{index + 1}</span>
                  ) : (
                    <span className="rank-num">{index + 1}</span>
                  )}
                </td>
                <td className="team-cell">
                  <div className="team-cell-inner">
                    <span className="team-dot" style={{ background: team.color }}></span>
                    <div>
                      <p className="team-full-name">{team.team}</p>
                      <p className="team-short-name">{team.shortName}</p>
                    </div>
                  </div>
                </td>
                <td>{team.played}</td>
                <td className="won-cell">{team.won}</td>
                <td className="lost-cell">{team.lost}</td>
                <td className={`nrr-cell ${parseFloat(team.nrr) > 0 ? "positive" : "negative"}`}>
                  {team.nrr}
                </td>
                <td className="points-cell">{team.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="legend">
        <div className="legend-item">
          <span className="legend-color qualifier"></span>
          <span>Qualifies for playoffs</span>
        </div>
        <div className="legend-item">
          <span className="legend-color eliminated"></span>
          <span>Eliminated from playoffs</span>
        </div>
      </div>

    </div>
  );
}

export default PointsTable;
