// import logo from "./assets/AgroLogo.small.png"
import './App.css'
import MainMap from "./pages/MainMap"
import { useState } from "react";
import { type Location } from "./useGeoLocation";
import { useTranslation } from 'react-i18next';
import i18next from 'i18next';
import Header from "./partials/Header";
import Nav from "./partials/Nav";
import Footer from "./partials/Footer";

function App() {

  const { t, i18n } = useTranslation();

  const currentLanguage = i18next.resolvedLanguage;

  function changeLanguage() {
    i18n.changeLanguage(currentLanguage === "el" ? "en" : "el");
  }

  const [location, setLocation] = useState<Location>({
    loaded: false,
    coordinates: null,
    error: null
  });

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

        <Header />
        <Nav />

        <main>
          {/* MAP */}
          <MainMap location={location} />
        </main>

        {/* CONTROLS */}
        <div id="controls" className="flex justify-between">
          <div id="location">
            <button className="btn" id="get-location" onClick={getLocation}>{t('get_location')}</button>
          </div>

          <button
            className="btn-white-sm !font-light !px-4"
            id="lang-switcher"
            onClick={changeLanguage}>{currentLanguage === "el" ? "English" : "Ελληνικά"}
          </button>
        </div>

        <Footer />

      </section>
    </>
  )
}

export default App;