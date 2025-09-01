// hooks/useCountryGeoJson.ts
import { useEffect, useState } from 'react';
import { GeoJsonObject } from 'geojson';

const GEO_JSON_COUNTRY_URL = '/data/countries.geojson';

export const useCountryGeoJson = () => {
    const [data, setData] = useState<GeoJsonObject | null>(null);

    useEffect(() => {
        let mounted = true;

        const fetchGeoJson = async () => {
            try {
                const res = await fetch(GEO_JSON_COUNTRY_URL);
                const geoData = await res.json();
                if (mounted) {
                    setData(geoData);
                }
            } catch (error) {
                console.error("Failed to fetch country GeoJSON:", error);
            }
        };

        fetchGeoJson();

        return () => {
            mounted = false;
        };
    }, []);

    return data;
};