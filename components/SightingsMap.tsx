"use client";

import { Sighting } from "@/app/data/sampleSightings";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useMemo } from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

type SightingsMapProps = {
  sightings: Sighting[];
};

export function SightingsMap({ sightings }: SightingsMapProps) {
  const markerIcon = useMemo(
    () =>
      L.divIcon({
        className: "",
        html: `<span style="
            display:block;
            width:16px;
            height:16px;
            border-radius:999px;
            border:3px solid #ffffff;
            background:#ff5630;
            box-shadow:0 0 20px rgba(255,86,48,.7);
          "></span>`,
        iconSize: [16, 16],
        iconAnchor: [8, 8],
      }),
    []
  );

  const center = useMemo(() => {
    if (!sightings.length) {
      return { lat: 39.8283, lng: -98.5795 }; // Continental U.S. center fallback
    }

    const avgLat =
      sightings.reduce((sum, item) => sum + item.latitude, 0) / sightings.length;
    const avgLng =
      sightings.reduce((sum, item) => sum + item.longitude, 0) / sightings.length;

    return { lat: avgLat, lng: avgLng };
  }, [sightings]);

  return (
    <MapContainer
      center={[center.lat, center.lng]}
      zoom={4}
      scrollWheelZoom={false}
      className="h-full w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {sightings.map((sighting) => (
        <Marker
          key={sighting.id}
          position={[sighting.latitude, sighting.longitude]}
          icon={markerIcon}
        >
          <Popup>
            <div className="space-y-1">
              <p className="font-semibold">
                {sighting.city}, {sighting.state}
              </p>
              <p className="text-sm text-gray-700">
                {sighting.date} @ {sighting.time}
              </p>
              <p className="text-sm font-medium text-red-600">
                {sighting.type}
              </p>
              <p className="text-sm text-gray-600">{sighting.notes}</p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

