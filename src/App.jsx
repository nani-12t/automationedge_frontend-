import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./redux/store";
import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Teams from "./pages/Teams";
import TeamDetail from "./pages/TeamDetail";
import PointsTable from "./pages/PointsTable";
import Schedule from "./pages/Schedule";
import Favourites from "./pages/Favourites";
import "./App.css";

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <BrowserRouter>
          <div className="app-container">
            <Navbar />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/teams" element={<Teams />} />
                <Route path="/teams/:id" element={<TeamDetail />} />
                <Route path="/points-table" element={<PointsTable />} />
                <Route path="/schedule" element={<Schedule />} />
                <Route path="/favourites" element={<Favourites />} />
                <Route path="*" element={
                  <div style={{ textAlign: "center", padding: "60px", color: "#a0aec0" }}>
                    <h2 style={{ color: "#e4b84d", fontSize: "32px" }}>404 - Page Not Found</h2>
                    <p>This page does not exist.</p>
                  </div>
                } />
              </Routes>
            </main>
          </div>
        </BrowserRouter>
      </ThemeProvider>
    </Provider>
  );
}

export default App;
