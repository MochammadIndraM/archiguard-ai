import { useState } from "react";

export const useGeolocation = () => {
    const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);

    const getPosition = () => {
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition((pos) => {
                setCoords({
                    lat: pos.coords.latitude,
                    lng: pos.coords.longitude,
                });
            });
        }
    };

    return { coords, getPosition };
};