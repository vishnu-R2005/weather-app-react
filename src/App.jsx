import { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  const searchWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error("City not found");
      }

      const data = await response.json();

      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      searchWeather();
    }
  };

  return (
    <div
      style={{
        textAlign: "center",
        padding: "30px",
        fontFamily: "Arial",
      }}
    >
      <h1>🌦 Weather App</h1>

      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={handleKeyPress}
        style={{
          padding: "10px",
          width: "250px",
          marginRight: "10px",
        }}
      />

      <button
        onClick={searchWeather}
        style={{
          padding: "10px 20px",
          cursor: "pointer",
        }}
      >
        Search
      </button>

      {loading && <h2>Loading...</h2>}

      {error && (
        <h2 style={{ color: "red" }}>
          {error}
        </h2>
      )}

      {weather && (
        <div
          style={{
            marginTop: "20px",
            border: "1px solid #ccc",
            borderRadius: "10px",
            padding: "20px",
            width: "300px",
            marginInline: "auto",
          }}
        >
          <h2>{weather.name}</h2>

          <h3>{weather.main.temp}°C</h3>

          <p>
            Condition:
            {" "}
            {weather.weather[0].main}
          </p>

          <p>
            Description:
            {" "}
            {weather.weather[0].description}
          </p>

          <p>
            Humidity:
            {" "}
            {weather.main.humidity}%
          </p>

          <p>
            Wind Speed:
            {" "}
            {weather.wind.speed} m/s
          </p>

          <p>
            Feels Like:
            {" "}
            {weather.main.feels_like}°C
          </p>

          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="weather icon"
          />
        </div>
      )}
    </div>
  );
}

export default App;