# Skyline Weather

A responsive multi-page weather app built with React, React Router, and Axios.

## Features
- Routes: `/` (dashboard), `/about`, `/contact` with a shared `Navbar` (no full-page reloads)
- Weather for a default city fetched on mount with `useEffect`
- City `<select>` with 7 cities; changing it fetches new data automatically
- Temperature (°C/°F) and theme (light/dark) preferences saved in `localStorage`
- Accessible contact form with paired `<label>` / input / `<textarea>`

## API choice
[Open-Meteo](https://open-meteo.com/) (`https://api.open-meteo.com/v1/forecast`).
It is a free third-party REST API that needs **no API key**, so there are no
environment variables to configure. Temperature, humidity and a WMO weather
code are requested; the app maps the code to a readable condition.

## Local setup
```bash
git clone <your-repo-url>
cd react-weather-app
npm install
npm run dev
```
Open the URL printed in the terminal (usually http://localhost:5173).

Production build: `npm run build`, preview it with `npm run preview`.

## Project structure
```
src/
  components/  Navbar, WeatherCard
  pages/       Home, About, Contact
  hooks/       useLocalStorage
  services/    weatherApi (Axios calls)
  data/        cities list
  utils/       weather code descriptions
```

## Environment variables
None required.
