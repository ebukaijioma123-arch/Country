import { useEffect } from 'react'

export default function CountryModal({ country, onClose }) {
  // Close with the Escape key
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

 const languages = country.languages || 'N/A'
 const currencies = country.currencies || 'N/A'

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose} aria-label="Close">×</button>
        <img src={country.flags.svg} alt={country.flags.alt || `Flag of ${country.name.common}`} />
        <h2>{country.name.official}</h2>
        <ul>
          <li><strong>Region:</strong> {country.region} {country.subregion && `· ${country.subregion}`}</li>
          <li><strong>Capital:</strong> {country.capital?.join(', ') ?? 'N/A'}</li>
          <li><strong>Population:</strong> {country.population.toLocaleString()}</li>
          <li><strong>Area:</strong> {country.area?.toLocaleString()} km²</li>
          <li><strong>Languages:</strong> {languages}</li>
          <li><strong>Currencies:</strong> {currencies}</li>
        </ul>
      </div>
    </div>
  )
}