const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

export class CityNotFoundError extends Error {
  constructor(query) {
    super("City not found");
    this.query = query;
  }
}

// Call 1: turn a city name into coordinates
export async function findCity(query) {
  const url = `${GEO_URL}?name=${encodeURIComponent(query)}&count=1&language=en&format=json`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Location service unavailable");

  const data = await res.json();
  if (!data.results?.length) throw new CityNotFoundError(query);

  const { name, country, admin1, latitude, longitude } = data.results[0];
  return { name, country, region: admin1, latitude, longitude };
}

// Call 2: get the weather for those coordinates
export async function getWeather({ latitude, longitude }) {
  const params = new URLSearchParams({
    latitude,
    longitude,
    current: "temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m",
    daily: "weather_code,temperature_2m_max,temperature_2m_min",
    timezone: "auto",
    forecast_days: 5,
  });

  const res = await fetch(`${FORECAST_URL}?${params}`);
  if (!res.ok) throw new Error("Weather service unavailable");

  const data = await res.json();
  return {
    current: {
      temperature: data.current.temperature_2m,
      code: data.current.weather_code,
      wind: data.current.wind_speed_10m,
      humidity: data.current.relative_humidity_2m,
    },
    daily: data.daily.time.map((date, i) => ({
      date,
      code: data.daily.weather_code[i],
      max: data.daily.temperature_2m_max[i],
      min: data.daily.temperature_2m_min[i],
    })),
  };
}