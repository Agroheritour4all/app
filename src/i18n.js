import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// the translations (the next section moves them into files)
const resources = {
  en: {
    translation: {
      home: "Home",
      about: "About",
      welcome: 'Welcome to React and react-i18next',
      get_location: "Get Current Location"
    }
  },
  el: {
    translation: {
      home: "Αρχική",
      about: "Ποιοι είμαστε",
      welcome: 'Bienvenue à React et react-i18next',
      get_location: "Εύρεση της τοποθεσίας μου"
    }
  }
};

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources,
    lng: 'el', // if you're using a language detector, do not define lng
    interpolation: {
      // React escapes what it renders; escape t() output yourself
      // before dangerouslySetInnerHTML
      escapeValue: false
    }
  });

export default i18n;  