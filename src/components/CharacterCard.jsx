import React, { useEffect, useState } from "react";
import { fetchSpecies } from "../services/api";

const CharacterCard = ({ character, onClick }) => {
  const [species, setSpecies] = useState("Human");

  useEffect(() => {
    if (character.species.length > 0) {
      fetchSpecies(character.species[0]).then(setSpecies);
    }
  }, [character]);

  const getIdFromUrl = (url) => {
    const parts = url.split("/").filter(Boolean);
    return parts[parts.length - 1];
  };

  const id = getIdFromUrl(character.url);

  const colors = {
    Human: "#3498db",
    Droid: "#95a5a6",
    Wookiee: "#8e5c2c",
  };

  return (
  <div
    className="card"
    style={{ background: colors[species] || "#2ecc71" }}
    onClick={onClick}
  >
    <img
      src={`https://raw.githubusercontent.com/akabab/starwars-api/master/api/id/${id}.jpg`}
      alt={character.name}
      onError={(e) => {
        e.target.src =
          "https://via.placeholder.com/200x300?text=No+Image";
      }}
    />

    <div className="card-name">
      <h3>{character.name}</h3>
    </div>
  </div>
  );
}

export default CharacterCard;