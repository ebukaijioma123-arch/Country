export default function CountryCard({ country, isFavourite, onToggleFavourite, onOpen }) {
  return (
    <article className="card">
      <button className="card-body" onClick={() => onOpen(country)}>
        <img src={country.flags.svg} alt={country.flags.alt || `Flag of ${country.name.common}`} loading="lazy" />
        <div className="card-info">
          <h2>{country.name.common}</h2>
          <p><strong>Region:</strong> {country.region}</p>
          <p><strong>Capital:</strong> {country.capital?.[0] ?? 'N/A'}</p>
          <p><strong>Population:</strong> {country.population.toLocaleString()}</p>
        </div>
      </button>
      <button
        className={`fav ${isFavourite ? 'active' : ''}`}
        onClick={() => onToggleFavourite(country.cca3)}
        aria-label={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
        aria-pressed={isFavourite}
      >
        {isFavourite ? '★' : '☆'}
      </button>
    </article>
  )
}