export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="search"
      className="search"
      placeholder="Search for a country..."
      aria-label="Search countries"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  )
}