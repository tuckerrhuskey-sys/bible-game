// The map's projection: plain kilometres east and south of the top-left corner.
// Good enough for a region this size (Rome to Susa); shapes and places both use it.
export const BOX = { west: 10, east: 50, south: 24, north: 43.5 };
// The coastlines are drawn a bit past BOX so a tall phone screen never runs off the edge.
export const CLIP = { west: 2, east: 58, south: 14, north: 50 };
const LAT0 = 33;
const KX = 111.32 * Math.cos((LAT0 * Math.PI) / 180); // km per degree of longitude
const KY = 110.95; // km per degree of latitude
export const project = (lat, lon) => [(lon - BOX.west) * KX, (BOX.north - lat) * KY];
export const WIDTH = (BOX.east - BOX.west) * KX;
export const HEIGHT = (BOX.north - BOX.south) * KY;
// Straight-line distance in km between two projected points.
export const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
