import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [query, setQuery] = useState("");
  const [allCountries, setAllCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch all countries once
  useEffect(() => {
    const fetchAll = async () => {
      try {
        setLoading(true);
        const baseUrl =
          "https://countries-search-data-prod-812920491762.asia-south1.run.app/countries";
        const res = await axios.get(baseUrl);
        setAllCountries(res.data || []);
        setFilteredCountries(res.data || []);
      } catch (err) {
        console.error("Error fetching countries:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  // Filter countries locally
  useEffect(() => {
    const delay = setTimeout(() => {
      if (!query) {
        setFilteredCountries(allCountries);
      } else {
        const filtered = allCountries.filter((country) =>
          country.common.toLowerCase().includes(query.toLowerCase())
        );
        setFilteredCountries(filtered);
      }
    }, 300);

    return () => clearTimeout(delay);
  }, [query, allCountries]);

  return (
    <div style={{ padding: 20 }}>
      <input
        type="text"
        placeholder="Search countries..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ width: "100%", padding: 10, marginBottom: 20 }}
        className="searchInput" // ✅ helpful for testing
      />

      {loading && <p>Loading...</p>}

      <div
        className="countriesContainer" // ✅ good for test structure
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
          gap: 15,
        }}
      >
        {filteredCountries.length ? (
          filteredCountries.map((country) => (
            <div
              key={country.common}
              className="countryCard" // ✅ required for Cypress tests
              style={{
                border: "1px solid #ccc",
                padding: 10,
                textAlign: "center",
                borderRadius: 8,
              }}
            >
              <img
                src={country.png}
                alt={country.common}
                className="countryFlag" // ✅ helpful for test visibility
                style={{ width: 80, height: 50, objectFit: "cover" }}
              />
              <p className="countryName">{country.common}</p>
            </div>
          ))
        ) : (
          !loading && <p>No countries found</p>
        )}
      </div>
    </div>
  );
}

export default App;
