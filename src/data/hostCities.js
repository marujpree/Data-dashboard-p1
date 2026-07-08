// FIFA World Cup 2026 host cities and their match venues.
// Coordinates point at each host stadium so the weather lookup is precise.
const hostCities = [
  { id: 'atlanta', city: 'Atlanta', country: 'USA', stadium: 'Mercedes-Benz Stadium', lat: 33.7554, lon: -84.4008 },
  { id: 'boston', city: 'Boston', country: 'USA', stadium: 'Gillette Stadium', lat: 42.0909, lon: -71.2643 },
  { id: 'dallas', city: 'Dallas', country: 'USA', stadium: 'AT&T Stadium', lat: 32.7473, lon: -97.0945 },
  { id: 'houston', city: 'Houston', country: 'USA', stadium: 'NRG Stadium', lat: 29.6847, lon: -95.4107 },
  { id: 'kansas-city', city: 'Kansas City', country: 'USA', stadium: 'Arrowhead Stadium', lat: 39.0489, lon: -94.4839 },
  { id: 'los-angeles', city: 'Los Angeles', country: 'USA', stadium: 'SoFi Stadium', lat: 33.9535, lon: -118.3392 },
  { id: 'miami', city: 'Miami', country: 'USA', stadium: 'Hard Rock Stadium', lat: 25.9580, lon: -80.2389 },
  { id: 'new-york-new-jersey', city: 'New York New Jersey', country: 'USA', stadium: 'MetLife Stadium', lat: 40.8135, lon: -74.0745, isFinal: true },
  { id: 'philadelphia', city: 'Philadelphia', country: 'USA', stadium: 'Lincoln Financial Field', lat: 39.9008, lon: -75.1675 },
  { id: 'san-francisco-bay-area', city: 'San Francisco Bay Area', country: 'USA', stadium: "Levi's Stadium", lat: 37.4032, lon: -121.9700 },
  { id: 'seattle', city: 'Seattle', country: 'USA', stadium: 'Lumen Field', lat: 47.5952, lon: -122.3316 },
  { id: 'guadalajara', city: 'Guadalajara', country: 'Mexico', stadium: 'Estadio Akron', lat: 20.6822, lon: -103.4620 },
  { id: 'mexico-city', city: 'Mexico City', country: 'Mexico', stadium: 'Estadio Azteca', lat: 19.3029, lon: -99.1505, isOpening: true },
  { id: 'monterrey', city: 'Monterrey', country: 'Mexico', stadium: 'Estadio BBVA', lat: 25.6699, lon: -100.2452 },
  { id: 'toronto', city: 'Toronto', country: 'Canada', stadium: 'BMO Field', lat: 43.6332, lon: -79.4186 },
  { id: 'vancouver', city: 'Vancouver', country: 'Canada', stadium: 'BC Place', lat: 49.2768, lon: -123.1119 },
]

export default hostCities
