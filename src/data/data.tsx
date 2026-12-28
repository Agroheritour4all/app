const centralSquareSourceCoords = [
  22.5482,
  39.9020
];
const unknownSourceCoords = [
  22.54842,
  39.90203
];
const centralSquareCoords = [
  22.548499,
  39.902039
];
const publicLibraryCoords = [
  22.5485,
  39.9022
];
const wineMuseumCoords = [
  22.5491,
  39.9019
];
const resistanceMonumentCoords = [
  22.5508,
  39.9026
];
const itiaSquare = [
  22.55085,
  39.90265
];
const sourceAndHolyCoords = [
  22.5513,
  39.9028
];
const kisavosViewCoords = [
  22.5525,
  39.9032
];
const saintAthanasiosCoords = [
  22.55255,
  39.90325
];
const karagatsisCoords = [
  22.55259,
  39.90329
]

// ChatGPT-based POIs
const POIs: GeoJSON.Feature<GeoJSON.Point>[] = [
  {
    "type": "Feature",
    "properties": {
      "name": "Fountain (central square)",
      "popupMsg": "Βρύση Κεντρικής Πλατείας",
      "audio": [
        "/assets/audio/audio-interest-demo.mp3"
      ],
      "confidence": "low",
      "note": "The central square is documented as having a traditional fountain; exact fountain position not verified.",
      "maps_query": "Fountain Central Square Rapsani Greece",
      "source": "https://www.driverstories.gr/en/",
      "google_maps": "https://www.google.com/maps/search/?api=1&query=Fountain+Central+Square+Rapsani+Greece"
    },
    "geometry": {
      "type": "Point",
      "coordinates": centralSquareSourceCoords
    }
  },
  {
    "type": "Feature",
    "properties": {
      "name": "Fountain (unidentified)",
      "popupMsg": "Βρύση (μη ταυτοποιημένη)",
      "audio": [
        "/assets/audio/audio-interest-demo.mp3"
      ],
      "confidence": "low",
      "note": "Rapsani has numerous named fountains; the itinerary's final fountain cannot be distinguished from the name alone. Village-centre fallback coordinate.",
      "maps_query": "Fountain Rapsani Greece",
      "source": "https://www.onlarissa.gr/2022/07/05/afto-to-chorio-tis-larisas-to-apokaloun-neromana-krines-fysikes-piges-ypogeya-ydata-kai-cheimarroi-foto/",
      "google_maps": "https://www.google.com/maps/search/?api=1&query=Fountain+Rapsani+Greece"
    },
    "geometry": {
      "type": "Point",
      "coordinates": unknownSourceCoords
    }
  },
  {
    "type": "Feature",
    "properties": {
      "name": "Central square",
      "popupMsg": "Κεντρική Πλατεία Ραψάνης",
      "Point 2": "Value for Point 2",
      "audio": [
        "/assets/audio/audio-interest-demo.mp3"
      ],
      "confidence": "approximate",
      "note": "Village-centre reference coordinate; the exact square pin is not independently verified.",
      "maps_query": "Central Square Rapsani Greece",
      "source": "https://mapcarta.com/12854444",
      "google_maps": "https://www.google.com/maps/search/?api=1&query=Central+Square+Rapsani+Greece"
    },
    "geometry": {
      "type": "Point",
      "coordinates": centralSquareCoords,
    }
  },
  {
    "type": "Feature",
    "properties": {
      "name": "Library of Rapsani",
      "popupMsg": "Δημοτική Βιβλιοθήκη Ραψάνης",
      "Point 1": "Value for Point 1",
      "audio": [
        "/assets/audio/audio-interest-demo.mp3"
      ],
      "confidence": "approximate",
      "note": "Located in the former community building on the central square; shares the square's provisional coordinate.",
      "maps_query": "Municipal Library Rapsani Greece",
      "source": "https://xenonasrapsanis.gr/rapsani/",
      "google_maps": "https://www.google.com/maps/search/?api=1&query=Municipal+Library+Rapsani+Greece"
    },
    "geometry": {
      "type": "Point",
      "coordinates": publicLibraryCoords
    }
  },
  {
    "type": "Feature",
    "properties": {
      "name": "Wine Museum",
      "popupMsg": "Μουσείο Οίνου και Αμπέλου Ραψάνης",
      "audio": [
        "/assets/audio/audio-interest-demo.mp3"
      ],
      "confidence": "low",
      "note": "Museum is documented near the central square; this is a provisional nearby coordinate, not a verified entrance pin.",
      "maps_query": "Rapsani Wine and Vine Museum Greece",
      "source": "https://gotempi.gr/me-mia-matia/oikismoi/rapsani/",
      "google_maps": "https://www.google.com/maps/search/?api=1&query=Rapsani+Wine+and+Vine+Museum+Greece"
    },
    "geometry": {
      "type": "Point",
      "coordinates": wineMuseumCoords
    }
  },
  {
    "type": "Feature",
    "properties": {
      "name": "Resistance memorial",
      "popupMsg": "Μνημείο Εθνικής Αντίστασης",
      "audio": [
        "/assets/audio/audio-interest-demo.mp3"
      ],
      "confidence": "medium",
      "note": "Confirmed at Square of Itia; coordinate inherits the provisional square pin.",
      "maps_query": "Memorial National Resistance Square Itia Rapsani Greece",
      "source": "https://rapsani.gr/2025/11/26/imera-panelladikou-eortasmou-tis-25-noemvriou/",
      "google_maps": "https://www.google.com/maps/search/?api=1&query=Memorial+National+Resistance+Square+Itia+Rapsani+Greece"
    },
    "geometry": {
      "type": "Point",
      "coordinates": resistanceMonumentCoords
    }
  },
  {
    "type": "Feature",
    "properties": {
      "name": "Square of Itia",
      "popupMsg": "Πλατεία Ιτιάς",
      "audio": [
        "/assets/audio/audio-interest-demo.mp3"
      ],
      "confidence": "low",
      "note": "Estimated position east/uphill of the central square based on published walking descriptions; requires field/map-pin verification.",
      "maps_query": "Plateia Itias Rapsani Greece",
      "source": "https://meditour.pedthessalias.gr/diadromi_detail.php?did=10&page=113",
      "google_maps": "https://www.google.com/maps/search/?api=1&query=Plateia+Itias+Rapsani+Greece"
    },
    "geometry": {
      "type": "Point",
      "coordinates": itiaSquare
    }
  },
  {
    "type": "Feature",
    "properties": {
      "name": "Fountain and shrine",
      "popupMsg": "Βρύση και προσκυνητάρι",
      "audio": [
        "/assets/audio/audio-interest-demo.mp3"
      ],
      "confidence": "low",
      "note": "Exact fountain/shrine pair could not be uniquely identified from public map records; approximate upper-village placement only.",
      "maps_query": "Fountain shrine Rapsani Greece",
      "source": "https://www.onlarissa.gr/2022/07/05/afto-to-chorio-tis-larisas-to-apokaloun-neromana-krines-fysikes-piges-ypogeya-ydata-kai-cheimarroi-foto/",
      "google_maps": "https://www.google.com/maps/search/?api=1&query=Fountain+shrine+Rapsani+Greece"
    },
    "geometry": {
      "type": "Point",
      "coordinates": sourceAndHolyCoords
    }
  },
  {
    "type": "Feature",
    "properties": {
      "name": "View of Kissavos",
      "popupMsg": "Θέα προς Κίσσαβο",
      "audio": [
        "/assets/audio/audio-interest-demo.mp3"
      ],
      "confidence": "low",
      "note": "Local reporting identifies the Agios Athanasios viewpoint as the place from which Karagatsis admired the view; this is a viewpoint-area estimate.",
      "maps_query": "Viewpoint Kissavos Agios Athanasios Rapsani",
      "source": "https://www.eleftheria.gr/larisa/%CE%B7-%CF%81%CE%B1%CF%88%CE%B1%CE%BD%CE%B7-%CF%84%CE%BF%CF%85-%CE%BA%CE%B1%CF%81%CE%B1%CE%B3%CE%B1%CF%84%CF%83%CE%B7-%CE%BA%CE%B1%CE%B9-%CF%84%CE%BF%CF%85-%CE%BF%CE%B9%CE%BD%CE%BF%CF%85/",
      "google_maps": "https://www.google.com/maps/search/?api=1&query=Viewpoint+Kissavos+Agios+Athanasios+Rapsani"
    },
    "geometry": {
      "type": "Point",
      "coordinates": kisavosViewCoords
    }
  },
  {
    "type": "Feature",
    "properties": {
      "name": "Ag. Athanasios",
      "popupMsg": "Ιερός Ναός Αγίου Αθανασίου",
      "audio": [
        "/assets/audio/audio-interest-demo.mp3"
      ],
      "confidence": "low",
      "note": "Church is confirmed in the upper part of Rapsani; coordinate is an estimated placement, not a verified church pin.",
      "maps_query": "Agios Athanasios Rapsani Larissa Greece",
      "source": "https://gotempi.gr/me-mia-matia/oikismoi/rapsani/",
      "google_maps": "https://www.google.com/maps/search/?api=1&query=Agios+Athanasios+Rapsani+Larissa+Greece"
    },
    "geometry": {
      "type": "Point",
      "coordinates": saintAthanasiosCoords
    }
  },
  {
    "type": "Feature",
    "properties": {
      "name": "Karagatsis statue",
      "popupMsg": "Προτομή Μ. Καραγάτση",
      "audio": [
        "/assets/audio/audio-interest-demo.mp3"
      ],
      "confidence": "low",
      "note": "Bust is in the courtyard of Agios Athanasios; shares the provisional church coordinate.",
      "maps_query": "Karagatsis bust Agios Athanasios Rapsani",
      "source": "https://visitthessaly.gr/protaseis/rapsani-krasohori-toy-olympoy",
      "google_maps": "https://www.google.com/maps/search/?api=1&query=Karagatsis+bust+Agios+Athanasios+Rapsani"
    },
    "geometry": {
      "type": "Point",
      "coordinates": karagatsisCoords
    }
  },
];

export const rapsaniGeoJSON: GeoJSON.GeoJSON = {
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "properties": {
        "description": "Διαδρομή Ραψάνης"
      },
      "geometry": {
        "type": "LineString",
        "coordinates": POIs.map(p => p.geometry.coordinates),
      }
    },
    ...POIs,
  ]
}

export const kraniaGeoJSON: GeoJSON.GeoJSON = {
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "properties": {},
      "geometry": {
        "type": "LineString",
        "coordinates": [
          [
            22.5509395,
            39.9094169
          ],
          [
            22.5514116,
            39.9089972
          ],
          [
            22.5516798,
            39.9085774
          ],
          [
            22.5522163,
            39.9083635
          ],
          [
            22.5526776,
            39.9080507
          ],
          [
            22.5530746,
            39.907631
          ],
          [
            22.5537827,
            39.9073265
          ]
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {},
      "geometry": {
        "type": "Point",
        "coordinates": [
          22.5509181,
          39.9094333
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {},
      "geometry": {
        "type": "Point",
        "coordinates": [
          22.5516262,
          39.9086104
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {},
      "geometry": {
        "type": "Point",
        "coordinates": [
          22.553729,
          39.9073512
        ]
      }
    }
  ]
}