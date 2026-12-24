const geoJSON: GeoJSON.GeoJSON = {
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "properties": {
        "description": "Διαδρομή από το σημείο Α στο σημείο Β"
      },
      "geometry": {
        "type": "LineString",
        "coordinates": [
          [
            22.4141638,
            40.0676205
          ],
          [
            22.4100825,
            40.0722013
          ],
          [
            22.4104453,
            40.0771287
          ],
          [
            22.4086314,
            40.0811884
          ],
          [
            22.4041873,
            40.0834784
          ],
          [
            22.3995618,
            40.086254
          ],
          [
            22.3992444,
            40.0894805
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "popupMsg": "Pop-up message for Point 1",
        "Point 1": "Value for Point 1",
        "audio": [
          "/assets/audio/audio-interest-demo.mp3"
        ]
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          22.4139824,
          40.0677246
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "popupMsg": "Pop-up message for Point 2",
        "Point 2": "Value for Point 2",
        "audio": [
          "/assets/audio/audio-interest-demo.mp3"
        ]
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          22.3991084,
          40.0895498
        ]
      }
    },
    // ChatGPT-based POIs
    {
      "type": "Feature",
      "properties": {
        "name": "Central square",
        "name_el": "Κεντρική Πλατεία Ραψάνης",
        "confidence": "approximate",
        "note": "Village-centre reference coordinate; the exact square pin is not independently verified.",
        "maps_query": "Central Square Rapsani Greece",
        "source": "https://mapcarta.com/12854444",
        "google_maps": "https://www.google.com/maps/search/?api=1&query=Central+Square+Rapsani+Greece"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          22.54849,
          39.90203
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "name": "Library of Rapsani",
        "name_el": "Δημοτική Βιβλιοθήκη Ραψάνης",
        "confidence": "approximate",
        "note": "Located in the former community building on the central square; shares the square's provisional coordinate.",
        "maps_query": "Municipal Library Rapsani Greece",
        "source": "https://xenonasrapsanis.gr/rapsani/",
        "google_maps": "https://www.google.com/maps/search/?api=1&query=Municipal+Library+Rapsani+Greece"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          22.54849,
          39.90203
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "name": "Fountain (central square)",
        "name_el": "Βρύση Κεντρικής Πλατείας",
        "confidence": "low",
        "note": "The central square is documented as having a traditional fountain; exact fountain position not verified.",
        "maps_query": "Fountain Central Square Rapsani Greece",
        "source": "https://www.driverstories.gr/en/",
        "google_maps": "https://www.google.com/maps/search/?api=1&query=Fountain+Central+Square+Rapsani+Greece"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          22.54849,
          39.90203
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "name": "Square of Itia",
        "name_el": "Πλατεία Ιτιάς",
        "confidence": "low",
        "note": "Estimated position east/uphill of the central square based on published walking descriptions; requires field/map-pin verification.",
        "maps_query": "Plateia Itias Rapsani Greece",
        "source": "https://meditour.pedthessalias.gr/diadromi_detail.php?did=10&page=113",
        "google_maps": "https://www.google.com/maps/search/?api=1&query=Plateia+Itias+Rapsani+Greece"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          22.5508,
          39.9026
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "name": "Resistance memorial",
        "name_el": "Μνημείο Εθνικής Αντίστασης",
        "confidence": "medium",
        "note": "Confirmed at Square of Itia; coordinate inherits the provisional square pin.",
        "maps_query": "Memorial National Resistance Square Itia Rapsani Greece",
        "source": "https://rapsani.gr/2025/11/26/imera-panelladikou-eortasmou-tis-25-noemvriou/",
        "google_maps": "https://www.google.com/maps/search/?api=1&query=Memorial+National+Resistance+Square+Itia+Rapsani+Greece"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          22.5508,
          39.9026
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "name": "Fountain and shrine",
        "name_el": "Βρύση και προσκυνητάρι",
        "confidence": "low",
        "note": "Exact fountain/shrine pair could not be uniquely identified from public map records; approximate upper-village placement only.",
        "maps_query": "Fountain shrine Rapsani Greece",
        "source": "https://www.onlarissa.gr/2022/07/05/afto-to-chorio-tis-larisas-to-apokaloun-neromana-krines-fysikes-piges-ypogeya-ydata-kai-cheimarroi-foto/",
        "google_maps": "https://www.google.com/maps/search/?api=1&query=Fountain+shrine+Rapsani+Greece"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          22.5513,
          39.9028
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "name": "Ag. Athanasios",
        "name_el": "Ιερός Ναός Αγίου Αθανασίου",
        "confidence": "low",
        "note": "Church is confirmed in the upper part of Rapsani; coordinate is an estimated placement, not a verified church pin.",
        "maps_query": "Agios Athanasios Rapsani Larissa Greece",
        "source": "https://gotempi.gr/me-mia-matia/oikismoi/rapsani/",
        "google_maps": "https://www.google.com/maps/search/?api=1&query=Agios+Athanasios+Rapsani+Larissa+Greece"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          22.5525,
          39.9032
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "name": "Karagatsis statue",
        "name_el": "Προτομή Μ. Καραγάτση",
        "confidence": "low",
        "note": "Bust is in the courtyard of Agios Athanasios; shares the provisional church coordinate.",
        "maps_query": "Karagatsis bust Agios Athanasios Rapsani",
        "source": "https://visitthessaly.gr/protaseis/rapsani-krasohori-toy-olympoy",
        "google_maps": "https://www.google.com/maps/search/?api=1&query=Karagatsis+bust+Agios+Athanasios+Rapsani"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          22.5525,
          39.9032
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "name": "Wine Museum",
        "name_el": "Μουσείο Οίνου και Αμπέλου Ραψάνης",
        "confidence": "low",
        "note": "Museum is documented near the central square; this is a provisional nearby coordinate, not a verified entrance pin.",
        "maps_query": "Rapsani Wine and Vine Museum Greece",
        "source": "https://gotempi.gr/me-mia-matia/oikismoi/rapsani/",
        "google_maps": "https://www.google.com/maps/search/?api=1&query=Rapsani+Wine+and+Vine+Museum+Greece"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          22.5491,
          39.9019
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "name": "View of Kissavos",
        "name_el": "Θέα προς Κίσσαβο",
        "confidence": "low",
        "note": "Local reporting identifies the Agios Athanasios viewpoint as the place from which Karagatsis admired the view; this is a viewpoint-area estimate.",
        "maps_query": "Viewpoint Kissavos Agios Athanasios Rapsani",
        "source": "https://www.eleftheria.gr/larisa/%CE%B7-%CF%81%CE%B1%CF%88%CE%B1%CE%BD%CE%B7-%CF%84%CE%BF%CF%85-%CE%BA%CE%B1%CF%81%CE%B1%CE%B3%CE%B1%CF%84%CF%83%CE%B7-%CE%BA%CE%B1%CE%B9-%CF%84%CE%BF%CF%85-%CE%BF%CE%B9%CE%BD%CE%BF%CF%85/",
        "google_maps": "https://www.google.com/maps/search/?api=1&query=Viewpoint+Kissavos+Agios+Athanasios+Rapsani"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          22.5525,
          39.9032
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "name": "Fountain (unidentified)",
        "name_el": "Βρύση (μη ταυτοποιημένη)",
        "confidence": "low",
        "note": "Rapsani has numerous named fountains; the itinerary's final fountain cannot be distinguished from the name alone. Village-centre fallback coordinate.",
        "maps_query": "Fountain Rapsani Greece",
        "source": "https://www.onlarissa.gr/2022/07/05/afto-to-chorio-tis-larisas-to-apokaloun-neromana-krines-fysikes-piges-ypogeya-ydata-kai-cheimarroi-foto/",
        "google_maps": "https://www.google.com/maps/search/?api=1&query=Fountain+Rapsani+Greece"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          22.54849,
          39.90203
        ]
      }
    }
  ]
}

export default geoJSON;