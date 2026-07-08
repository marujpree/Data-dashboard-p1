import CityRow from './CityRow'

function CityList({ cities }) {
  if (cities.length === 0) {
    return <p className="empty-state">No host cities match your search or filter.</p>
  }

  return (
    <div className="city-list">
      <div className="city-list-header">
        <span>City</span>
        <span>Stadium</span>
        <span>Country</span>
        <span>Temp</span>
        <span>Feels Like</span>
        <span>Condition</span>
        <span>Humidity</span>
        <span>Wind</span>
      </div>
      {cities.map((city) => (
        <CityRow key={city.id} city={city} />
      ))}
    </div>
  )
}

export default CityList
