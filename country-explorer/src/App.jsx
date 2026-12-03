import { useState, useEffect, useMemo } from 'react'
import { fetchCountries } from './services/countries'
import { useLocalStorage } from './hooks/useLocalStorage'
import SearchBar from './components/SearchBar'
import RegionFilter from './components/RegionFilter'
import CountryCard from './components/CountryCard'
import CountryModal from './components/CountryModal'
import { Loading, ErrorMessage, Empty } from './components/Status'

export default function App() {
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [search, setSearch] = useState('')
  const [region, setRegion] = useState('All')
  const [showFavourites, setShowFavourites] = useState(false)
  const [selected, setSelected] = useState(null)
  const [favourites, setFavourites] = useLocalStorage('favourites', [])

  async function load() {
    try {
      setLoading(true)
      setError(null)
      setCountries(await fetchCountries())
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  function toggleFavourite(code) {
    setFavourites((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    )
  }

  // Recalculated only when its inputs change
  const visible = useMemo(() => {
    const term = search.trim().toLowerCase()
    return countries.filter((c) => {
      const matchesSearch = c.name.common.toLowerCase().includes(term)
      const matchesRegion = region === 'All' || c.region === region
      const matchesFav = !showFavourites || favourites.includes(c.cca3)
      return matchesSearch && matchesRegion && matchesFav
    })
  }, [countries, search, region, showFavourites, favourites])

  return (
    <>
      <header className="header">
        <h1>🌍 Country Explorer</h1>
        <p>Browse, search and save your favourite countries.</p>
      </header>

      <main className="container">
        <div className="controls">
          <SearchBar value={search} onChange={setSearch} />
          <RegionFilter value={region} onChange={setRegion} />
          <button
            className={`toggle ${showFavourites ? 'active' : ''}`}
            onClick={() => setShowFavourites((v) => !v)}
            aria-pressed={showFavourites}
          >
            ★ Favourites ({favourites.length})
          </button>
        </div>

        {loading && <Loading />}
        {error && <ErrorMessage message={error} onRetry={load} />}

        {!loading && !error && (
          <>
            <p className="count">{visible.length} countries</p>
            {visible.length === 0 ? (
              <Empty text={showFavourites ? 'No favourites yet. Tap a ☆ to add one.' : 'No countries match your search.'} />
            ) : (
              <section className="grid">
                {visible.map((c) => (
                  <CountryCard
                    key={c.cca3}
                    country={c}
                    isFavourite={favourites.includes(c.cca3)}
                    onToggleFavourite={toggleFavourite}
                    onOpen={setSelected}
                  />
                ))}
              </section>
            )}
          </>
        )}
      </main>

      {selected && <CountryModal country={selected} onClose={() => setSelected(null)} />}
    </>
  )
}