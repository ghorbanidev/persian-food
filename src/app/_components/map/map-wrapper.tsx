"use client";

import dynamic from "next/dynamic";
import { MapProps } from "./types/map-props.type";

const Map = dynamic(() => import('./Map'), { ssr: false });

export default function MapWrapper({ lat, lng, title, zoom = 14 }: MapProps) {
    return (
        <Map lat={lat} lng={lng} title={title} zoom={zoom} />
    );
}