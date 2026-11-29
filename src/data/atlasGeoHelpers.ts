import { AtlasCoordinate, AtlasRoute } from './atlasTypes';

/**
 * Projects geographic coordinates (lat, lng) onto the 1000x600 Atlas SVG canvas.
 * Core projection covers Nile -> Mesopotamia -> Levant -> Anatolia -> Arabian Peninsula -> Horn of Africa
 * with clean margin clamping for distant locations (e.g. Tangier, Sri Lanka, Samarqand, India).
 */
export function projectLatLngToSvg(lat: number, lng: number): [number, number] {
  let svgX: number;
  if (lng < 24) {
    // Western Mediterranean / Atlantic edge (e.g., Tangier / Gibraltar)
    svgX = Math.max(36, 95 - (24 - lng) * 1.9);
  } else if (lng > 54) {
    // Eastern Asia / Persia / Central Asia / Indian Ocean edge (Samarqand, India, Sri Lanka)
    svgX = Math.min(968, 905 + (lng - 54) * 2.2);
  } else {
    svgX = 95 + ((lng - 24) / 30) * 810;
  }

  let svgY: number;
  if (lat < 10) {
    svgY = Math.min(572, 552 + (10 - lat) * 4);
  } else if (lat > 43) {
    svgY = Math.max(32, 46 - (lat - 43) * 2.5);
  } else {
    svgY = 552 - ((lat - 10) / 33) * 506;
  }

  return [Math.round(svgX * 10) / 10, Math.round(svgY * 10) / 10];
}

export function makeLoc(
  id: string,
  nameEn: string,
  nameBn: string,
  lat: number,
  lng: number,
  kind: AtlasCoordinate['kind'] = 'prophet_site',
  opts?: {
    nameAr?: string;
    numberBadge?: string;
    noteEn?: string;
    noteBn?: string;
  }
): AtlasCoordinate {
  const [svgX, svgY] = projectLatLngToSvg(lat, lng);
  return {
    id,
    nameEn,
    nameBn,
    nameAr: opts?.nameAr,
    lat,
    lng,
    svgX,
    svgY,
    kind,
    numberBadge: opts?.numberBadge,
    noteEn: opts?.noteEn,
    noteBn: opts?.noteBn,
  };
}

export function makeRoute(
  id: string,
  labelEn: string,
  labelBn: string,
  color: string,
  geoPoints: Array<[number, number]>,
  dashed = false
): AtlasRoute {
  return {
    id,
    labelEn,
    labelBn,
    color,
    dashed,
    geoPoints,
    svgPoints: geoPoints.map(([lat, lng]) => projectLatLngToSvg(lat, lng)),
  };
}
