const REGIONS = ['All', 'Africa', 'Americas', 'Asia', 'Europe', 'Oceania', 'Antarctic']

export default function RegionFilter({ value, onChange }) {
  return (
    <select
      className="select"
      aria-label="Filter by region"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      {REGIONS.map((r) => (
        <option key={r} value={r}>
          {r === 'All' ? 'All regions' : r}
        </option>
      ))}
    </select>
  )
}