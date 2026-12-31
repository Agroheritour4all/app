// import logo from "./assets/AgroLogo.small.png"
import './App.css'
import MainMap from "./pages/MainMap"
import { useReducer, useState, createContext, type ActionDispatch } from "react";
import { type Location } from "./useGeoLocation";
import { useTranslation } from 'react-i18next';
import i18next from 'i18next';
import Header from "./partials/Header";
import Nav from "./partials/Nav";
import Footer from "./partials/Footer";

interface DefaultState {
  state: {
    selectedGuide: "krania" | "rapsani"
  },
  dispatch: ActionDispatch<[action: unknown]>
}
const defaultState: DefaultState = { state: { selectedGuide: "rapsani" }, dispatch: () => undefined };

// eslint-disable-next-line
export const Context = createContext<DefaultState>(defaultState);

function App() {

  const { t, i18n } = useTranslation();

  const [state, dispatch] = useReducer(function reducer(prevState, action) {

    if (action.type === "SELECTED_GUIDE") {
      return { ...prevState, selectedGuide: action.value };
    }

    return prevState;

  }, defaultState.state);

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
    <Context.Provider value={{ state, dispatch }}>

      {/* Skip Link */}
      <a
        id="skip-to-map"
        href="#main-map-container"
        aria-label="Skip to map">
        Skip to map
      </a>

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
            className="btn-white-sm font-light! px-4!"
            id="lang-switcher"
            onClick={changeLanguage}>{currentLanguage === "el" ? "English" : "Ελληνικά"}
          </button>
        </div>

        <Footer />

      </section>
    </Context.Provider>
  )
}

export default App;