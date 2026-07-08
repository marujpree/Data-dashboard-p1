import { useState, useEffect } from 'react'
import Header from './components/Header'
import StatsRow from './components/StatsRow'
import SearchBar from './components/SearchBar'
import CountryFilter from './components/CountryFilter'
import CityList from './components/CityList'
import hostCities from './data/hostCities'
import './App.css'

const API_KEY = import.meta.env.VITE_WEATHERBIT_API_KEY

function App() {
  const [cities, setCities] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [countryFilter, setCountryFilter] = useState('All')

  useEffect(() => {
    async function fetchHostCityWeather() {
      try {
        const results = await Promise.all(
          hostCities.map(async (host) => {
            const response = await fetch(
              `https://api.weatherbit.io/v2.0/current?lat=${host.lat}&lon=${host.lon}&units=I&key=${API_KEY}`
            )
            if (!response.ok) {
              throw new Error(`Failed to fetch weather for ${host.city}`)
            }
            const json = await response.json()
            const observation = json.data[0]
            return {
              ...host,
              temp: observation.temp,
              feelsLike: observation.app_temp,
              humidity: observation.rh,
              windSpeed: observation.wind_spd,
              condition: observation.weather.description,
            }
          })
        )
        setCities(results)
      } catch (err) {
        setError(err.message)
      } finally {
        setIsLoading(false)
      }
    }

    fetchHostCityWeather()
  }, [])

  const filteredCities = cities
    .filter((city) => city.city.toLowerCase().includes(searchQuery.toLowerCase()))
    .filter((city) => countryFilter === 'All' || city.country === countryFilter)

  return (
    <div className="dashboard">
      <Header />

      {isLoading && <p className="status-message">Loading host city weather...</p>}
      {error && <p className="status-message status-error">{error}</p>}

      {!isLoading && !error && (
        <>
          <StatsRow cities={cities} />
          <div className="controls">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
            <CountryFilter value={countryFilter} onChange={setCountryFilter} />
          </div>
          <CityList cities={filteredCities} />
        </>
      )}
    </div>
  )
}

export default App
