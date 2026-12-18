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

        <Header />
        <Nav />

        <main>
          {/* MAP */}
          <MainMap location={location} />
        </main>

        {/* CONTROLS */}
        <div id="location">
          <button className="btn" id="get-location" onClick={getLocation}>{t('get_location')}</button>
        </div>

        <Footer />

      </section>
    </>
  )
}

export default App;