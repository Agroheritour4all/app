import { useState, useEffect, useCallback } from "react";

export interface Location {
  loaded: boolean,
  coordinates: null | { lat: string, lng: string },
  error: null | { code: number, message: string }
}

// Source: https://raw.githubusercontent.com/codegeous/react-component-depot/refs/heads/master/src/hooks/useGeoLocation.js
const useGeoLocation = () => {

  const [location, setLocation] = useState<Location>({
    loaded: false,
    coordinates: { lat: "", lng: "" },
    error: null
  });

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

  const onError = useCallback((error) => {
    setLocation({
      ...location,
      loaded: true,
      error: {
        code: error.code,
        message: error.message,
      },
    });
  }, [location]);

  useEffect(() => {
    if (!("geolocation" in navigator)) {
      // eslint-disable-next-line
      onError({
        code: 0,
        message: "Geolocation not supported",
      });
    }

    navigator.geolocation.getCurrentPosition(onSuccess, onError);
  }, [onError]);

  return location;
};

export default useGeoLocation;