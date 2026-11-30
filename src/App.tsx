// import logo from "./assets/AgroLogo.small.png"
import attribution from "./assets/detour-EE.small.png"
import './App.css'
import MainMap from "./MainMap"
import { useState } from "react";
import { type Location } from "./useGeoLocation";
import { useTranslation } from 'react-i18next';

function App() {

  const [location, setLocation] = useState<Location>({
    loaded: false,
    coordinates: null,
    error: null
  });

  const { t } = useTranslation();

  function getLocation() {

    const onSuccess = (location) => {
      setLocation({
        error: null,
        loaded: true,
        coordinates: {
          lat: location.coords.latitude,
          lng: location.coords.longitude,
        },
      });
    };

    const onError = (error) => {

      alert("Somethings went wrong! Please give location permissions for the app to function.")

      setLocation({
        ...location,
        loaded: true,
        error: {
          code: error.code,
          message: error.message,
        },
      });
    };

    navigator.geolocation.getCurrentPosition(onSuccess, onError);
  }

  return (
    <>

      <section id="app">

        {/* <h1>{t('welcome')}</h1> */}

        {/* LOGO */}
        <div className="hero">
          <h1>Agroheritour4All</h1>
          {/* <img src={logo} /> */}
        </div>

        <div id="map-container">
          <MainMap location={location} />
        </div>

        <div id="location">
          <button onClick={getLocation}>Get Current Location</button>
        </div>

        <div id="attribution">
          <a target='_blank' href="https://detour-eu-project.eu/">
            <img src={attribution} alt="" height="100%" />
          </a>
        </div>
      </section>
    </>
  )
}

export default App;