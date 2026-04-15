import React, { useEffect, useState } from "react";
import { fetchPeople } from "./services/api";
import CharacterCard from "./components/CharacterCard";
import CharacterModal from "./components/CharacterModal";
import Loader from "./components/Loader";
import Pagination from "./components/Pagination";
import "./styles/styles.css";

function App() {
  const [people, setPeople] = useState([]);
  const [next, setNext] = useState(null);
  const [prev, setPrev] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(null);

  const loadData = async (url) => {
    try {
      setLoading(true);
      const data = await fetchPeople(url);
      setPeople(data.results);
      setNext(data.next);
      setPrev(data.previous);
      setLoading(false);
    } catch {
      setError("Failed to fetch data");
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading) return <Loader />;
  if (error) return <p>{error}</p>;

  return (
    <div className="app">
      <h1>Star Wars Characters</h1>

      <div className="grid">
        {people.map((p, index) => (
          <CharacterCard
            key={index}
            character={p}
            onClick={() => setSelected(p)}
          />
        ))}
      </div>

      <Pagination next={next} prev={prev} loadData={loadData} />

      {selected && (
        <CharacterModal
          character={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}

export default App;