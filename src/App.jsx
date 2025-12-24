import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { gsap } from "gsap";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const outfitRef = useRef([]);

  const fetchWeather = async () => {
  if (!city.trim()) {
    setError("Please enter a city name");
    setWeather(null);
    return;
  }

  try {
    const res = await axios.get(
      `http://127.0.0.1:8000/api/weather/?city=${city.trim()}`
    );
    console.log("API response:", res.data); // <- ADD THIS
    setWeather(res.data);
    setError("");
  } catch (err) {
    console.log("API error:", err);
    setWeather(null);
    setError("Unable to fetch weather");
  }
};


  useEffect(() => {
    if (weather) {
      gsap.fromTo(
        outfitRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.2, duration: 0.8, ease: "power3.out" }
      );
    }
  }, [weather]);

  const getOutfits = () => {
    if (!weather) return [];
    if (weather.temperature < 15) return ["🧥 Jacket", "🧣 Scarf", "👖 Jeans"];
    if (weather.temperature < 30) return ["👕 T-Shirt", "👖 Jeans", "👟 Sneakers"];
    return ["👕 Cotton Shirt", "🩳 Shorts", "🩴 Sandals"];
  };

  return (
    <div className="container">
      <h1>Weather Outfit App</h1>

      <div className="search">
        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button type="button" onClick={fetchWeather}>
          Search
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      {weather && (
        <>
          <h2>{weather.city}</h2>
          <p>
            {weather.temperature}°C — {weather.condition}
          </p>

          <div className="outfits">
            {getOutfits().map((item, index) => (
              <div
                key={item + index}
                className="card"
                ref={(el) => (outfitRef.current[index] = el)}
              >
                {item}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default App;
