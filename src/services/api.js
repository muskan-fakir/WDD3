const BASE_URL = "https://swapi.dev/api"; // ✅ correct

export const fetchPeople = async (url) => {
  const res = await fetch(url || `${BASE_URL}/people/`);
  if (!res.ok) throw new Error("API Error");
  return res.json();
};

export const fetchHomeworld = async (url) => {
  const res = await fetch(url);
  return res.json();
};

export const fetchSpecies = async (url) => {
  if (!url) return "Human";
  const res = await fetch(url);
  const data = await res.json();
  return data.name;
};