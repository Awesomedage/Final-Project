// src/components/GameCard.jsx
import React from "react";
import { Link } from "react-router-dom";
import { useSavedGames } from "../context/SavedGamesContext";
import "./GameCard.css";

function GameCard({ game }) {
  if (!game) return null;

  const id = String(game.id ?? game.appid ?? "");
  const name = game.name;
  const type = game.type || (game.appid ? "Video Game" : "Board Game");
  const releaseDate = game.releaseDate || game.release_date?.date || game.yearPublished || "N/A";
  const rating = game.rating || game.averageRating || "N/A";
  const image = game.header_image || game.image || "";

  const { isGameSaved, toggleSaveGame } = useSavedGames();
  const isSaved = isGameSaved(id);

  return (
    <div className="game-card">
      {image && <img src={image} alt={name} className="game-card-img" />}
      <h3>{name}</h3>
      <p><strong>Type:</strong> {type}</p>
      <p><strong>Release/Year:</strong> {releaseDate}</p>
      <p><strong>Rating:</strong> {rating}</p>
      <div className="game-card-actions">
        <Link to={`/game/${id}`} className="btn-details">
          Details
        </Link>
        <button
          onClick={() => toggleSaveGame(game)}
          className={`btn-save ${isSaved ? "btn-save-remove" : "btn-save-add"}`}
        >
          {isSaved ? "Unsave" : "Save Game"}
        </button>
      </div>
    </div>
  );
}

export default GameCard;