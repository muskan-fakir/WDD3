import React, { useEffect, useState } from "react";
import { fetchHomeworld } from "../services/api";

const CharacterModal = ({ character, onClose }) => {
  const [home, setHome] = useState(null);

  useEffect(() => {
    fetchHomeworld(character.homeworld).then(setHome);
  }, [character]);
  
  const formatDate = (date) => {
    const d = new Date(date);
    return d.toLocaleDateString("en-GB");
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <button onClick={onClose}>X</button>

        <h2>{character.name}</h2>
        <p>Height: {character.height / 100} m</p>
        <p>Mass: {character.mass} kg</p>
        <p>Created: {formatDate(character.created)}</p>
        <p>Films: {character.films.length}</p>
        <p>Birth Year: {character.birth_year}</p>

        {home && (
          <>
            <h3>Homeworld</h3>
            <p>Name: {home.name}</p>
            <p>Terrain: {home.terrain}</p>
            <p>Climate: {home.climate}</p>
            <p>Population: {home.population}</p>
          </>
        )}
      </div>
    </div>
  );
};

export default CharacterModal;