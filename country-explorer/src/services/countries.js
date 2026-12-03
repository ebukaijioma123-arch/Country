const BASE_URL = 'https://api.restcountries.com/countries/v5'
const API_KEY = import.meta.env.VITE_COUNTRIES_API_KEY
const PAGE_SIZE = 100 // free plan maximum

// Drop the heavy parts we never use, so each response stays small
const OMIT = [
  'names.translations',
  'names.native',
  'flag.colors',
  'leaders',
  'descriptions',
  'date',
  'demonyms',
  'memberships',
  'classification',
  'economy',
  'links',
].join(',')

// Convert the v5 shape into the shape our components expect
function toCountry(c) {
  const alpha2 = c.codes?.alpha_2?.toLowerCase()

  return {
    // Some territories have no ISO code, so fall back to the uuid
    cca3: c.codes?.alpha_3 || c.uuid,
    name: { common: c.names?.common, official: c.names?.official },
    flags: {
      // || (not ??) because the API returns "" when there is no flag
      svg: c.flag?.url_svg || (alpha2 ? `https://flags.restcountries.com/v5/w320/${alpha2}.png` : ''),
      alt: c.flag?.description,
    },
    region: c.region,
    subregion: c.subregion,
    population: c.population ?? 0,
    capital: (c.capitals ?? []).map((cap) => cap.name),
    area: c.area?.kilometers,
    languages: (c.languages ?? []).map((l) => l.name).join(', '),
    currencies: (c.currencies ?? [])
      .map((cur) => (cur.symbol ? `${cur.name} (${cur.symbol})` : cur.name))
      .join(', '),
  }
}

async function fetchPage(offset) {
  const url = `${BASE_URL}?limit=${PAGE_SIZE}&offset=${offset}&response_fields_omit=${OMIT}`
  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${API_KEY}` },
  })

  const body = await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(body?.errors?.[0]?.message ?? `Request failed (${response.status})`)
  }
  return body.data
}

export async function fetchCountries() {
  if (!API_KEY) {
    throw new Error('Missing API key. Add VITE_COUNTRIES_API_KEY to .env.local and restart.')
  }

  // New cache name, so any old bad data is ignored
  const cached = sessionStorage.getItem('countries-v2')
  if (cached) return JSON.parse(cached)

  const all = []
  let offset = 0
  let more = true

  while (more) {
    const { objects, meta } = await fetchPage(offset)
    all.push(...objects)
    more = meta.more
    offset += PAGE_SIZE
  }

  const countries = all.map(toCountry)
  sessionStorage.setItem('countries-v2', JSON.stringify(countries))
  return countries
}