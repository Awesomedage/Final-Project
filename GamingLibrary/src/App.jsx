// src/App.jsx
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { SavedGamesProvider } from "./context/SavedGamesContext";
import ProtectedRoute from "./components/ProtectedRoute";
import HomePage from "./Pages/HomePage";
import VideoGamesPage from "./Pages/VideoGamesPage";
import BoardGamesPage from "./Pages/BoardGamesPage";
import GameDetailPage from "./Pages/GameDetailPage";
import SavedPage from "./Pages/SavedPage";
import AboutPage from "./Pages/AboutPage";
import LoginPage from "./Pages/LoginPage";
import RegisterPage from "./Pages/RegisterPage";
import NotFoundPage from "./Pages/NotFoundPage";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { getSteamGames } from "./services/Steam";
import { searchBoardGames, getFallbackBoardGames } from "./services/BoardGame";

function normalizeGame(game, defaultType) {
  const type = game.type || defaultType || (game.appid ? "Video Game" : "Board Game");
  const id = String(game.id ?? game.appid ?? "");
  return {
    ...game,
    id,
    type,
    image: game.header_image || game.image || "",
  };
}

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [allGames, setAllGames] = useState([]);
  const [liveResults, setLiveResults] = useState([]);

  useEffect(() => {
    async function loadGames() {
      const [steamResult, boardResult] = await Promise.allSettled([
        getSteamGames(),
        searchBoardGames(""),
      ]);

      const steamGames =
        steamResult.status === "fulfilled" && Array.isArray(steamResult.value)
          ? steamResult.value.map((g) => normalizeGame(g, "Video Game"))
          : [];

      const rawBoard =
        boardResult.status === "fulfilled" &&
        Array.isArray(boardResult.value) &&
        boardResult.value.length > 0
          ? boardResult.value
          : getFallbackBoardGames();

      const boardGames = rawBoard.map((g) => normalizeGame(g, "Board Game"));
      setAllGames([...steamGames, ...boardGames]);
    }

    loadGames();
  }, []);

  const handleSearch = async (query) => {
    const trimmed = query.trim();
    setSearchQuery(trimmed);

    if (!trimmed) {
      setLiveResults([]);
      return;
    }

    try {
      const [steamRes, boardRes] = await Promise.allSettled([
        getSteamGames(trimmed),
        searchBoardGames(trimmed),
      ]);

      const steamMatches =
        steamRes.status === "fulfilled" && Array.isArray(steamRes.value)
          ? steamRes.value.map((g) => normalizeGame(g, "Video Game"))
          : [];

      const boardMatches =
        boardRes.status === "fulfilled" && Array.isArray(boardRes.value)
          ? boardRes.value.map((g) => normalizeGame(g, "Board Game"))
          : [];

      setLiveResults([...steamMatches, ...boardMatches]);
    } catch (err) {
      console.error("Game search failed:", err);
      setLiveResults([]);
    }
  };

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const searchResults = trimmedQuery
    ? Array.from(
        new Map(
          [...allGames, ...liveResults]
            .filter(
              (game) =>
                game &&
                game.name &&
                game.name.toLowerCase().includes(trimmedQuery)
            )
            .map((game) => [`${game.type}-${game.id}`, game])
        ).values()
      )
    : null;

  return (
    <AuthProvider>
      <SavedGamesProvider>
        <Router>
          <Header onSearch={handleSearch} />
          <main style={{ minHeight: "80vh" }}>
            <Routes>
              <Route path="/" element={<HomePage searchResults={searchResults} />} />
              <Route path="/video-games" element={<VideoGamesPage />} />
              <Route path="/board-games" element={<BoardGamesPage />} />
              <Route path="/game/:id" element={<GameDetailPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/about" element={<AboutPage />} />
              
              {/* Protected Routes */}
              <Route element={<ProtectedRoute />}>
                <Route path="/saved" element={<SavedPage />} />
              </Route>

              {/* 404 Catch-all */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
        </Router>
      </SavedGamesProvider>
    </AuthProvider>
  );
}

export default App;