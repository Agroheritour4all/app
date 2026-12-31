import "./MainMap.css";
import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, Marker, Popup, useMap, GeoJSON, Rectangle, ZoomControl } from "react-leaflet";
// import MarkerClusterGroup from "react-leaflet-cluster";
import useGeoLocation from "../useGeoLocation";
import {
  CircleMarker,
  Icon,
  Marker as LeafletMarker,
  // divIcon,
  // point, 
  type LatLngTuple
} from "leaflet";
import i18next from "i18next";
import markerIcon from "../assets/marker-icon.png";
import { rapsaniGeoJSON, kraniaGeoJSON } from "../data/data";
import { useCallback, useRef, useContext, useEffect } from "react";
import { Context } from "../App";

// https://github.com/Leaflet/Leaflet.Translations/blob/main/locales/el.js
const el = {
  'Map': 'Χάρτης',
  'Marker': 'Σημάδι',
  'Zoom in': 'Μεγέθυνση',
  'Zoom out': 'Σμίκρυνση',
  'Layers': 'Στρώματα',
  'Enter fullscreen': 'Ενεργοποίηση πλήρους οθόνης',
  'Exit fullscreen': 'Απενεργοποίηση πλήρους οθόνης',
  'Close popup': 'Κλείσιμο αναδυόμενου παραθύρου'
};

// create custom icon
const customIcon = new Icon({
  iconUrl: markerIcon,
  // iconUrl: require("./icons/placeholder.png"),
  iconSize: [38, 38] // size of the icon
});

// markers
type Markers = { id: number, geocode: LatLngTuple, popUp: string }[]
const markers: Markers = [
  {
    id: 1,
    geocode: [48.86, 2.3522],
    popUp: "Hello, I am pop up 1"
  },
  {
    id: 2,
    geocode: [48.85, 2.3522],
    popUp: "Hello, I am pop up 2"
  },
  {
    id: 3,
    geocode: [48.855, 2.34],
    popUp: "Hello, I am pop up 3"
  }
];

function GeoLocationCenter() {

  const location = useGeoLocation();
  const map = useMap();

  if (location.coordinates && location.loaded) {

    const center: LatLngTuple = [Number(location.coordinates.lat), Number(location.coordinates.lng)];
    map.setView(center, map.getZoom());

  }

  return null;
}

function GeoLocationMapper({ location }) {

  const map = useMap();

  if (location.coordinates && location.loaded) {

    const center: LatLngTuple = [Number(location.coordinates.lat), Number(location.coordinates.lng)];
    map.setView(center, map.getZoom());

  }

  return null;
}

const osmTiles = {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright',
  url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
}

// eslint-disable-next-line
const gmapsTiles = {
  attribution: "Google Maps",
  maxZoom: 20,
  subdomains: ["mt0", "mt1", "mt2", "mt3"],
  url: "http://{s}.google.com/vt/lyrs=p&x={x}&y={y}&z={z}", // Terrain
  // url: "http://{s}.google.com/vt/lyrs=s,h&x={x}&y={y}&z={z}", // Satellite
  // url: "http://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}", // Regular
}

const centerCoords: [number, number] = [39.9026, 22.5508];
const zoomLevel = 14;
const poiText = i18next.t('poi');
const mapText = i18next.t('map');

function AccessibleMap({ label }: { label: string }) {

  const map = useMap();

  useEffect(() => {
    const container = map.getContainer();
    container.setAttribute("role", "region");
    container.setAttribute("aria-label", label);
  }, [map, label]);

  return null;
}

// Based on: https://codesandbox.io/p/sandbox/react-leaflet-with-marker-cluster-8kb8b0
export default function Map({ location }) {

  // Todo: Create (inclusive) map synopsis: "Create a 2-4 sentence summary describing what is in the map and what users can expect. This allows users to decide if they want to continue reading. It’s like a first glance at a visual map."

  // const currentCenter: LatLngTuple = [Number(location.coordinates.lat), Number(location.coordinates.lng)]; // as LatLngTuple
  const readyToCenter = location.coordinates && location.loaded;
  const currentAudio = useRef<null | HTMLAudioElement>(null);
  const { state } = useContext(Context);

  const handleFeature = useCallback(function handleFeatureFn(feature, layer) {

    const { popupMsg } = feature.properties;

    layer.on({
      click: function (event) {

        const { audio } = feature.properties;
        const audioURL: string = audio ? audio[0] : null;

        if (currentAudio.current) {
          currentAudio.current.pause();
          currentAudio.current.currentTime = 0;
        }

        if (!audioURL) {
          return false;
        }

        currentAudio.current = new Audio(audioURL);

        currentAudio.current.play().catch(console.error);
      }
    });

    if (popupMsg) {
      layer.bindPopup(popupMsg);
    }

  }, []);

  const handlePointToLayer = useCallback(function handlePointToLayerFn(feature, latlng) {

    const circleMarkerOptions = { radius: 10, color: "black", fillColor: "orange" };

    // https://leafletjs.com/examples/accessibility/
    return new LeafletMarker(latlng, { alt: `${poiText}: ${feature.properties.popupMsg}` });
    // return new CircleMarker(latlng, circleMarkerOptions);

  }, []);

  return (
    <MapContainer
      id="main-map-container"
      // Remove logo for accessibility purposes
      attributionControl={false}
      center={centerCoords}
      zoomControl={false}
      // whenReady={()=> console.log("Ready...")}
      // Under test:
      // fullscreenControl={true}
      zoom={zoomLevel}>

      <AccessibleMap label="Βασικός χάρτης" />

      <ZoomControl
        zoomInTitle="Μεγέθυνση"
        zoomOutTitle="Σμίκρυνση"
        position="topleft"
      />

      <TileLayer {...osmTiles} />
      {/* <TileLayer { ...gmapsTiles }/> */}

      {/* <GeoLocationCenter /> */}
      {readyToCenter && <GeoLocationMapper location={location} />}

      {/* <Rectangle bounds={[[39.9020, 22.5482], [39.9032, 22.5525]]} /> */}

      <GeoJSON
        // Force re-render
        key={state.selectedGuide}
        pointToLayer={handlePointToLayer}
        onEachFeature={handleFeature}
        data={state.selectedGuide === "krania" ? kraniaGeoJSON : rapsaniGeoJSON} />

      {/* {markers.map((marker) => (
        <Marker 
          key={marker.id} 
          alt={marker.popUp} 
          position={marker.geocode} 
          icon={customIcon}>
          <Popup>{marker.popUp}</Popup>
        </Marker>
      ))} */}

    </MapContainer>
  );

}
