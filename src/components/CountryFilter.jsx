const COUNTRIES = ['All', 'USA', 'Mexico', 'Canada']

function CountryFilter({ value, onChange }) {
  return (
    <select
      className="country-filter"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      aria-label="Filter by host country"
    >
      {COUNTRIES.map((country) => (
        <option key={country} value={country}>
          {country === 'All' ? 'All Countries' : country}
        </option>
      ))}
    </select>
  )
}

export default CountryFilter
