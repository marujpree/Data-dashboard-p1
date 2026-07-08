function CityRow({ city }) {
  return (
    <div className={`city-row country-${city.country.toLowerCase()}`}>
      <span className="city-name">
        {city.city}
        {city.isOpening && <span className="badge badge-opening">Opening Match</span>}
        {city.isFinal && <span className="badge badge-final">Final</span>}
      </span>
      <span className="city-stadium">{city.stadium}</span>
      <span className="city-country">
        <span className="country-dot" />
        {city.country}
      </span>
      <span className="city-temp">{Math.round(city.temp)}&deg;F</span>
      <span className="city-feels-like">{Math.round(city.feelsLike)}&deg;F</span>
      <span className="city-condition">{city.condition}</span>
      <span className="city-humidity">{city.humidity}%</span>
      <span className="city-wind">{city.windSpeed.toFixed(1)} mph</span>
    </div>
  )
}

export default CityRow
