import { describeWeather, formatTemp, formatDay } from "../weather";

export default function DayCard({ day, index, unit }) {
  const { icon, label } = describeWeather(day.code);

  return (
    <li className="card day">
      <h3>{formatDay(day.date, index)}</h3>
      <span className="day__icon" role="img" aria-label={label}>{icon}</span>
      <p className="day__temps">
        <strong>{formatTemp(day.max, unit)}</strong>
        <span>{formatTemp(day.min, unit)}</span>
      </p>
    </li>
  );
}