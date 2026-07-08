function StatsRow({ cities }) {
  if (cities.length === 0) return null

  const avgTemp = (
    cities.reduce((sum, city) => sum + city.temp, 0) / cities.length
  ).toFixed(1)

  const hottest = cities.reduce((max, city) => (city.temp > max.temp ? city : max), cities[0])
  const coldest = cities.reduce((min, city) => (city.temp < min.temp ? city : min), cities[0])

  const conditionCounts = cities.reduce((counts, city) => {
    counts[city.condition] = (counts[city.condition] || 0) + 1
    return counts
  }, {})
  const [mostCommonCondition, mostCommonCount] = Object.entries(conditionCounts).sort(
    (a, b) => b[1] - a[1]
  )[0]

  return (
    <section className="stats-row">
      <div className="stat-card">
        <span className="stat-label">Average Temp</span>
        <span className="stat-value">{avgTemp}&deg;F</span>
        <span className="stat-detail">Across all {cities.length} host cities</span>
      </div>
      <div className="stat-card">
        <span className="stat-label">Hottest City</span>
        <span className="stat-value">{Math.round(hottest.temp)}&deg;F</span>
        <span className="stat-detail">{hottest.city}</span>
      </div>
      <div className="stat-card">
        <span className="stat-label">Coldest City</span>
        <span className="stat-value">{Math.round(coldest.temp)}&deg;F</span>
        <span className="stat-detail">{coldest.city}</span>
      </div>
      <div className="stat-card">
        <span className="stat-label">Most Common Sky</span>
        <span className="stat-value stat-value-text">{mostCommonCondition}</span>
        <span className="stat-detail">
          {mostCommonCount} of {cities.length} cities
        </span>
      </div>
    </section>
  )
}

export default StatsRow
