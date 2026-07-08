function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      className="search-bar"
      placeholder="Search host cities..."
      value={value}
      onChange={(event) => onChange(event.target.value)}
      aria-label="Search host cities"
    />
  )
}

export default SearchBar
