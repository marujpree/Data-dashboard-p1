# Web Development Project 5 - *World Cup 2026 Host City Weather*

Submitted by: **Santiago Reyes**

This web app: **is a live weather dashboard for all 16 official host cities of the 2026 FIFA World Cup (United States, Mexico, and Canada). It fetches current conditions for each host stadium's location from the WeatherBit API, surfaces summary statistics across all cities, and lets the user search by city name and filter by host country.**

Time spent: **5** hours spent in total

## Required Features

The following **required** functionality is completed:

- [x] **The site has a dashboard displaying a list of data fetched using an API call**
  - The dashboard displays all 16 host cities, one per row
  - Each row includes stadium, country, temperature, feels-like temperature, sky condition, humidity, and wind speed
- [x] **`useEffect` React hook and `async`/`await` are used**
- [x] **The app dashboard includes at least three summary statistics about the data** 
  - The app dashboard includes at least three summary statistics about the data, such as:
    - Average temperature across all 16 host cities
    - Hottest host city and its temperature
    - Coldest host city and its temperature
    - Most common sky condition across all cities
- [x] **A search bar allows the user to search for an item in the fetched data**
  - The search bar **correctly** filters items in the list, only displaying items matching the search query
  - The list of results dynamically updates as the user types into the search bar
- [x] **An additional filter allows the user to restrict displayed items by specified categories**
  - The filter restricts items in the list using a **different attribute** than the search bar (host country vs. city name)
  - The filter **correctly** filters items in the list, only displaying items matching the filter attribute in the dashboard
  - The dashboard list dynamically updates as the user adjusts the filter

The following **optional** features are implemented:

- [ ] Multiple filters can be applied simultaneously
- [ ] Filters use different input types
  - e.g., as a text input, a dropdown or radio selection, and/or a slider
- [ ] The user can enter specific bounds for filter values

The following **additional** features are implemented:

* [x] Badges flag the Opening Match host city (Mexico City) and the Final host city (New York New Jersey)
* [x] Light/dark mode support that follows the user's system preference

## Video Walkthrough

Here's a walkthrough of implemented user stories:

<img src='http://i.imgur.com/link/to/your/gif/file.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />

<!-- Replace this with whatever GIF tool you used! -->
GIF created with ...  
<!-- Recommended tools:
[Kap](https://getkap.co/) for macOS
[ScreenToGif](https://www.screentogif.com/) for Windows
[peek](https://github.com/phw/peek) for Linux. -->

## Notes

WeatherBit's free "current weather" endpoint only returns data for a single location per request, not a searchable list. To build a 16-row dashboard, the app calls the endpoint once per host city's stadium coordinates in parallel (`Promise.all` inside `useEffect`) and merges the results with local host-city metadata (country, stadium name, opening/final flags).

Some official host regions (e.g. "New York New Jersey" and "San Francisco Bay Area") aren't single geocodable cities, so the app looks up weather using the actual stadium's coordinates (MetLife Stadium in East Rutherford, NJ; Levi's Stadium in Santa Clara, CA) while still displaying the official host region name.

## License

    Copyright 2026 [name of copyright owner]

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.
