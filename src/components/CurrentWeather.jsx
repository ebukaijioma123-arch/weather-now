import { describeWeather, formatTemp } from "../weather";

export default function CurrentWeather({ location, current, unit }) {
  const { icon, label } = describeWeather(current.code);
  const place = [location.name, location.region, location.country]
    .filter(Boolean)
    .join(", ");

  return (
    <section className="card current" aria-label="Current weather">
      <h2>{place}</h2>
      <div className="current__main">
        <span className="current__icon" aria-hidden="true">{icon}</span>
        <span className="current__temp">{formatTemp(current.temperature, unit)}</span>
      </div>
      <p className="current__label">{label}</p>
      <p className="current__meta">
        Humidity {current.humidity}% · Wind {Math.round(current.wind)} km/h
      </p>
    </section>
  );
}