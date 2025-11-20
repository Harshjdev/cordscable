import { useState, useEffect } from 'react';

const useGeolocation = () => {
    const [location, setLocation] = useState({
        loaded: false,
        coordinates: { lat: "", lng: "" },
        error: null,
    });

    useEffect(() => {
        if (!("geolocation" in navigator)) {
            setLocation({
                loaded: true,
                error: "Geolocation not supported",
                coordinates: { lat: "", lng: "" },
            });
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                setLocation({
                    loaded: true,
                    coordinates: {
                        lat: position.coords.latitude,
                        lng: position.coords.longitude,
                    },
                    error: null,
                });
            },
            (error) => {
                setLocation({
                    loaded: true,
                    error: error.message,
                    coordinates: { lat: "", lng: "" },
                });
            }
        );
    }, []);

    return location;
};

export default useGeolocation;
