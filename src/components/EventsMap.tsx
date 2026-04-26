"use client";

import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import type { EventRow } from "@/lib/events";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import iconUrl from "leaflet/dist/images/marker-icon.png";
import iconRetinaUrl from "leaflet/dist/images/marker-icon-2x.png";
import shadowUrl from "leaflet/dist/images/marker-shadow.png";

// Fix default marker icons in bundlers.
const DefaultIcon = L.icon({
  iconUrl: iconUrl.src,
  iconRetinaUrl: iconRetinaUrl.src,
  shadowUrl: shadowUrl.src,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

type Props = {
  events: EventRow[];
  center?: [number, number];
  zoom?: number;
};

export function EventsMap({ events, center = [36.8065, 10.1815], zoom = 12 }: Props) {
  return (
    <div className="h-[420px] w-full overflow-hidden rounded-2xl border bg-white">
      <MapContainer center={center} zoom={zoom} scrollWheelZoom className="h-full w-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {events.map((e) => (
          <Marker key={e.id} position={[e.lat, e.lng]}>
            <Popup>
              <div className="text-sm">
                <div className="font-semibold">{e.title}</div>
                <div className="text-zinc-600">{e.location_name ?? "Location"}</div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

