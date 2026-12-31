import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// the translations (the next section moves them into files)
const resources = {
  en: {
    translation: {
      home: "Home",
      map: "Map",
      skipToMap: "Skip to Map",
      poi: "Point of Interest",
      about: "About",
      welcome: 'Welcome to React and react-i18next',
      get_location: "Get Current Location",
      guides: [
        { value: "krania", label: "Guide: Krania" },
        { value: "rapsani", label: "Guide: Rapsani" },
      ],
      pages: {
        about: {
          title: "Agroheritour4all Olympus",
          content: "Through participatory planning initiatives, the Agroheritour4all Olympus project aims to promote digital transformation, green transition and inclusion, with a focus on holistic sustainable tourism in the broader Olympus region.",
          partners: "Partners",
        }
      }
    }
  },
  el: {
    translation: {
      home: "Αρχική",
      map: "Χάρτης",
      skipToMap: "Skip to Map",
      poi: "Σημείο ενδιαφέροντος",
      about: "Ποιοι είμαστε",
      welcome: 'Bienvenue à React et react-i18next',
      get_location: "Εύρεση της τοποθεσίας μου",
      guides: [
        { value: "krania", label: "Διαδρομή: Κρανιά" },
        { value: "rapsani", label: "Διαδρομή: Ραψάνη" },
      ],
      pages: {
        about: {
          title: "Agroheritour4all Olympus",
          content: "Μέσα από δράσεις συμμετοχικού σχεδιασμού, το έργο Agroheritour4all Olympus επιχειρεί να προωθήσει την ψηφιακή αναβάθμιση, την πράσινη μετάβαση και τη συμπερίληψη με γνώμονα τον ολιστικά βιώσιμο τουρισμό στην περιοχή του Ολύμπου.",
          partners: "Εταίροι",
        }
      }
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