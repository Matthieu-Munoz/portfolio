"use client";

import type { LatLngExpression } from "leaflet";
import { MapContainer, TileLayer } from "react-leaflet";

const BESANCON_CENTER: LatLngExpression = [
  47.238383838912014, 6.024384669532164,
];

export default function ContactMap() {
  const styleId =
    process.env.NEXT_PUBLIC_MAPBOX_STYLE_ID ??
    "matthieumunoz/cl4ji3z2f001814mqlqqu6ndt";
  const accessToken = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN ?? "";

  const tileUrl = `https://api.mapbox.com/styles/v1/${styleId}/tiles/256/{z}/{x}/{y}@2x?access_token=${accessToken}`;

  return (
    <div className="contact__infos__map-wrapper">
      <MapContainer
        className="contact__infos__map"
        center={BESANCON_CENTER}
        zoom={13}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url={tileUrl}
        />
      </MapContainer>
    </div>
  );
}
