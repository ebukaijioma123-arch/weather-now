export default function RecentList({ places, onSelect }) {
  if (places.length === 0) return null;

  return (
    <section className="recent" aria-label="Recent searches">
      <h2>Recent searches</h2>
      <ul>
        {places.map((place) => (
          <li key={`${place.latitude},${place.longitude}`}>
            <button type="button" onClick={() => onSelect(place)}>
              {place.name}
              {place.country ? `, ${place.country}` : ""}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}