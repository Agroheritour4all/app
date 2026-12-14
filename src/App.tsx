// import logo from "./assets/AgroLogo.small.png"
import attribution from "./assets/detour-EE.small.png"
import './App.css'
import MainMap from "./MainMap"
import { useState } from "react";
import { type Location } from "./useGeoLocation";
import { useTranslation } from 'react-i18next';
import i18next from 'i18next';

function App() {

  const [location, setLocation] = useState<Location>({
    loaded: false,
    coordinates: null,
    error: null
  });

  const { t, i18n } = useTranslation();

  const currentLanguage = i18next.resolvedLanguage;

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

  function changeLanguage() {
    i18n.changeLanguage(currentLanguage === "el" ? "en" : "el");
  }

  return (
    <>

      <section id="app">

        {/* LOGO */}
        <div className="hero">
          <h1>Agroheritour4All</h1>
          {/* <img src={logo} /> */}
        </div>

        <nav>
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">About</button>
        </nav>

        <div id="map-container">
          <MainMap location={location} />
        </div>

        <div id="location">
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-full" id="get-location" onClick={getLocation}>{t('get_location')}</button>
          <button className="bg-blue-500 hover:bg-blue-700 font-bold py-3 px-4 rounded-full" id="lang-switcher" onClick={changeLanguage}>{currentLanguage === "el" ? "English" : "Ελληνικά"}</button>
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