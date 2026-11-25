import React, { useState, useEffect } from "react";
import { CountriesMap } from "./types";
import CountriesList from "./components/CountriesList";

const App: React.FC = () => {
  const [countries, setCountries] = useState<CountriesMap | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/countries.json")
      .then((res) => {
        if (!res.ok) throw new Error("Помилка завантаження JSON");
        return res.json();
      })
      .then((data: CountriesMap) => {
        setCountries(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(String(err));
        setLoading(false);
      });
  }, []);

  return (
    <div className="app">
      <h1>Країни та столиці</h1>

      {loading && <div className="status">Завантаження…</div>}
      {error && <div className="error">{error}</div>}
      {countries && <CountriesList countries={countries} />}
    </div>
  );
};

export default App;