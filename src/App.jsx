import { useEffect, useRef, useState } from "react";
import { CityNotFoundError, findCity, getWeather } from "./api";
import SearchForm from "./components/SearchForm";
import CurrentWeather from "./components/CurrentWeather";
import DayCard from "./components/DayCard";
import RecentList from "./components/RecentList";
import UnitToggle from "./components/UnitToggle";

const STORAGE_KEY = "weather-now:recent";
const MAX_RECENT = 5;

function loadRecent() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch {
    return [];
  }
}

export default function App() {
  const [location, setLocation] = useState(null);
  const [weather, setWeather] = useState(null);
  const [unit, setUnit] = useState("C");
  const [recent, setRecent] = useState(loadRecent);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState("");
  const latestRequest = useRef(0);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recent));
  }, [recent]);

  async function load(getPlace) {
    const requestId = ++latestRequest.current;
    setStatus("loading");
    setError("");

    try {
      const place = await getPlace();
      const data = await getWeather(place);

      // Ignore this result if the user has started a newer search
      if (requestId !== latestRequest.current) return;

      setLocation(place);
      setWeather(data);
      setStatus("success");
      setRecent((prev) =>
        [
          place,
          ...prev.filter(
            (p) => p.latitude !== place.latitude || p.longitude !== place.longitude
          ),
        ].slice(0, MAX_RECENT)
      );
    } catch (err) {
      if (requestId !== latestRequest.current) return;
      setStatus("error");
      setError(
        err instanceof CityNotFoundError
          ? `We couldn't find "${err.query}". Check the spelling and try again.`
          : "Something went wrong. Check your connection and try again."
      );
    }
  }

  const handleSearch = (query) => load(() => findCity(query));
  const handleSelectRecent = (place) => load(async () => place);

  return (
    <main className="app">
      <header className="app__header">
        <h1>Weather Now</h1>
        <p>Search any city and see the weather today and the days ahead.</p>
      </header>

      <SearchForm onSearch={handleSearch} disabled={status === "loading"} />

      <div aria-live="polite">
        {status === "idle" && (
          <p className="message">Search for a city to get started.</p>
        )}
        {status === "loading" && (
          <p className="message">
            <span className="spinner" aria-hidden="true" /> Loading weather…
          </p>
        )}
        {status === "error" && <p className="message message--error">{error}</p>}
      </div>

      {status === "success" && (
        <>
          <UnitToggle unit={unit} onChange={setUnit} />
          <CurrentWeather location={location} current={weather.current} unit={unit} />
          <ul className="forecast">
            {weather.daily.map((day, i) => (
              <DayCard key={day.date} day={day} index={i} unit={unit} />
            ))}
          </ul>
        </>
      )}

      <RecentList places={recent} onSelect={handleSelectRecent} />
    </main>
  );
}