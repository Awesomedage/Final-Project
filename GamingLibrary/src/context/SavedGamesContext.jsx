// src/context/SavedGamesContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const SavedGamesContext = createContext();

export function SavedGamesProvider({ children }) {
  const [savedGames, setSavedGames] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    try {
      if (user) {
        const allSaved = JSON.parse(localStorage.getItem('savedGamesByUser')) || {};
        const userKey = user.username || user.email;
        setSavedGames(allSaved[userKey] || []);
      } else {
        const guestSaved = JSON.parse(localStorage.getItem('savedGames')) || [];
        setSavedGames(guestSaved);
      }
    } catch (err) {
      console.error('Failed to load saved games:', err);
      setSavedGames([]);
    }
  }, [user]);

  const isGameSaved = (id) => {
    return savedGames.some((game) => String(game.id ?? game.appid) === String(id));
  };

  const toggleSaveGame = (game) => {
    const gameId = String(game.id ?? game.appid ?? '');
    
    setSavedGames((prev) => {
      const exists = prev.some((g) => String(g.id ?? g.appid) === gameId);
      let updated;
      if (exists) {
        updated = prev.filter((g) => String(g.id ?? g.appid) !== gameId);
      } else {
        updated = [...prev, { ...game, id: gameId }];
      }

      try {
        if (user) {
          const userKey = user.username || user.email;
          const allSaved = JSON.parse(localStorage.getItem('savedGamesByUser')) || {};
          allSaved[userKey] = updated;
          localStorage.setItem('savedGamesByUser', JSON.stringify(allSaved));
        } else {
          localStorage.setItem('savedGames', JSON.stringify(updated));
        }
      } catch (err) {
        console.error('Failed to save to localStorage:', err);
      }

      return updated;
    });
  };

  return (
    <SavedGamesContext.Provider value={{ savedGames, isGameSaved, toggleSaveGame }}>
      {children}
    </SavedGamesContext.Provider>
  );
}

export function useSavedGames() {
  const context = useContext(SavedGamesContext);
  if (!context) {
    // Safe fallback for tests rendering components outside the provider
    return {
      savedGames: [],
      isGameSaved: () => false,
      toggleSaveGame: () => {},
    };
  }
  return context;
}