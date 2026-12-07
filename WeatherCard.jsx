import { describeWeather } from "../utils/weatherCodes.js";

const toF = (c) => (c * 9) / 5 + 32;

export default function WeatherCard({ cityName, weather, unit }) {
  const temp = unit === "C" ? weather.temperatureC : toF(weather.temperatureC);

  return (
    <section className="card" aria-live="polite">
      <h2>{cityName}</h2>
      <p className="temp">
        {Math.round(temp)}°<span>{unit}</span>
      </p>
      <dl className="metrics">
        <div>
          <dt>Conditions</dt>
          <dd>{describeWeather(weather.weatherCode)}</dd>
        </div>
        <div>
          <dt>Humidity</dt>
          <dd>{weather.humidity}%</dd>
        </div>
      </dl>
      <p className="muted">Observed {weather.observedAt.replace("T", " ")} local time</p>
    </section>
  );
}
