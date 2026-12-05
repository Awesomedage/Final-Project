// src/Pages/SavedPage.jsx
import React from "react";
import GameGrid from "../components/GameGrid";
import { useSavedGames } from "../context/SavedGamesContext";

function SavedPage() {
  const { savedGames } = useSavedGames();

  return (
    <div className="saved-page" style={{ padding: "2rem" }}>
      <h1>Your Saved Games</h1>
      {savedGames.length === 0 ? (
        <p>You haven't saved any games yet. Browse video games or board games to add some!</p>
      ) : (
        <GameGrid games={savedGames} />
      )}
    </div>
  );
}

export default SavedPage;