"use client";

import L, { LatLngLiteral } from "leaflet";
import "leaflet/dist/leaflet.css";
import { useMemo, useState } from "react";
import {
  MapContainer,
  Marker,
  TileLayer,
  useMapEvents,
} from "react-leaflet";

type PostLocationPickerProps = {
  value?: LatLngLiteral | null;
  onChange?: (value: LatLngLiteral) => void;
};

const defaultCenter: LatLngLiteral = { lat: 39.8283, lng: -98.5795 };

export function PostLocationPicker({
  value,
  onChange,
}: PostLocationPickerProps) {
  const [selected, setSelected] = useState<LatLngLiteral | null>(
    value ?? null
  );

  const markerIcon = useMemo(
    () =>
      L.divIcon({
        className: "",
        html: `<span style="
            display:block;
            width:18px;
            height:18px;
            border-radius:999px;
            border:3px solid #ffffff;
            background:#ff5630;
            box-shadow:0 0 20px rgba(255,86,48,.7);
          "></span>`,
        iconSize: [18, 18],
        iconAnchor: [9, 9],
      }),
    []
  );

  function MapClickHandler() {
    useMapEvents({
      click(event) {
        const newPoint = event.latlng;
        setSelected(newPoint);
        onChange?.(newPoint);
      },
    });
    return null;
  }

  return (
    <MapContainer
      center={selected ?? defaultCenter}
      zoom={selected ? 9 : 4}
      scrollWheelZoom={false}
      className="h-full w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapClickHandler />
      {selected && <Marker position={selected} icon={markerIcon} />}
    </MapContainer>
  );
}

