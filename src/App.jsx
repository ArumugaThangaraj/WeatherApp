
import './App.css';
import { useState, useEffect } from 'react';
import cloudyIcon from './assets/cloudy.png';
import clearSkyIcon from './assets/clearSkyIcon.png';
import searchIcon from './assets/searchIcon.png';
import rainyIcon from './assets/rainyIcon.png';
import snowIcon from './assets/snowIcon.png';
import longitudeIcon from './assets/longitudeIcon.png';
import thunderIcon from './assets/ThunderStorm.png';
import latitudeIcon from './assets/latitudeIcon.png';
import humidityIcon from './assets/humidityIcon.png';
import windIcon from './assets/windIcon.png';
const WeatherDetails = (props) => {
  return (
    <>
      <div className="images">
        <img src={props.icon} alt="Icon" />
      </div>
      <div className="details">
        <p className='temp'>{props.temp}°C</p>
        <h2>{props.city}</h2>
        <p>{props.country}</p>
      </div>
      <div className="codes">
        <div className="latIcon element">
          <img src={latitudeIcon} alt="LatitudeIcon" />
          <h4>Latitude</h4>
          <p>{props.lat}</p>
        </div>
        <div className="longIcon element">
          <img src={longitudeIcon} alt="LongitudeIcon" />
          <h4>Longitude</h4>
          <p>{props.long}</p>
        </div>
      </div>
      <div className="hw">
        <div className="humidity">
          <img src={humidityIcon} alt="humidityIcon" />
          <p>{props.humidity}%</p>
          <h4>Humidity</h4>
        </div>
        <div className="wind">
          <img src={windIcon} alt="windIcon" />
          <p>{props.wind} km/hr</p>
          <h4>Wind</h4>
        </div>
      </div>
    </>

  )
}

const App = () => {
  const [loading, setLoading] = useState(false);
  const [city, setCity] = useState("Chennai");
  const [text, setText] = useState("Chennai");
  const [country, setCountry] = useState("IN");
  const [temp, setTemp] = useState(0);
  const [icon, setIcon] = useState(snowIcon);
  const [lat, setLat] = useState(0);
  const [long, setLong] = useState(0);
  const [humidity, setHumidity] = useState(0);
  const [wind, setWind] = useState(0);
  const [error, setError] = useState("");
  const [citynotfound, setCityNotFound] = useState(false);
  const weatherIcons = {
    "01d": clearSkyIcon,
    "01n": clearSkyIcon,
    "02d": cloudyIcon,
    "02n": cloudyIcon,
    "03d": cloudyIcon,
    "03n": cloudyIcon,
    "04d": cloudyIcon,
    "04n": cloudyIcon,
    "09d": rainyIcon,
    "09n": rainyIcon,
    "10d": rainyIcon,
    "10n": rainyIcon,
    "11d": thunderIcon,
    "11n": thunderIcon,
    "13d": snowIcon,
    "13n": snowIcon,
    "50d": snowIcon,
    "50n": snowIcon,
  }

  const search = async () => {
    setLoading(true);
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=${import.meta.env.VITE_API_KEY}&units=metric`;
    try {
      let res = await fetch(url);
      let data = await res.json();
      console.log(data);
      if (data.cod === "404") {
        setCityNotFound(true);
        setLoading(false);
        return;
      }
      setCity(data.name);
      setTemp(data.main.temp);
      setCountry(data.sys.country);
      setLat(data.coord.lat);
      setLong(data.coord.lon);
      setHumidity(data.main.humidity);
      setWind(data.wind.speed);
      const weatherIconCode = data.weather[0].icon;
      setIcon(weatherIcons[weatherIconCode] || clearSkyIcon)
      setCityNotFound(false);
    }
    catch (error) {
      console.error("Error fetching weather data:", error);
      setError("Failed to fetch weather data. Please try again later.");
    }
    finally {
      setLoading(false);
    }
  }
  const handleCity = (e) => {
    setText(e.target.value);
  }

  const handleKey = (e) => {
    if (e.key === "Enter") {
      search();
    }
  }
  useEffect(function () {
    search();
  }, [])
  return (
    <div className='container'>
      <div className="input-container">
        <input type="text" placeholder="Search city" onChange={handleCity} value={text} onKeyDown={handleKey} />
        <div className='searchIcon' onClick={() => { search(); }}>
          <img src={searchIcon} alt="Search" />
        </div>
      </div>

     

     {loading && <div className="loading">Loading...</div>} 
      {error && <div className='error'>{error}</div>}
      {citynotfound && <div className="cityNotFound">City not found</div>}
       {!loading && !error && !citynotfound &&<WeatherDetails icon={icon} city={city} temp={temp} text={text} country={country} lat={lat} long={long} humidity={humidity} wind={wind} />}
      <footer>
        <p>Designed by Groot🍁</p>
      </footer>
    </div>

  )
};

export default App;
