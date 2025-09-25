'use client';

import { useEffect } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapProps } from './types/map-props.type';


export default function Map({ lat, lng, title, zoom = 14 }: MapProps) {
  useEffect(() => {
    const map = L.map('map').setView([lat, lng], zoom);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
    }).addTo(map);

    L.marker([lat, lng], {
      icon: L.icon({
        iconUrl: '/images/map/marker-icon.png',
        shadowUrl: '/images/map/marker-shadow.png',
        popupAnchor: [12, 6],
      }),
    })
      .addTo(map)
      .bindPopup(`<b>${title}</b>`)
      .openPopup();

    return () => {
      map.remove();
    };
  }, [lat, lng, zoom, title]);

  return <div id="map" style={{ minHeight: '100%', width: "100%", position: "absolute" , zIndex:"1" }} />;
}
