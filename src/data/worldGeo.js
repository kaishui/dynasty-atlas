// 世界底图投影（与 world.js 生成时一致）
export const WW = 1000;
export const WH = 392;

const LAT_TOP = 84;
const SCALE = WW / 360;

export const projectWorld = ([lon, lat]) => [(lon + 180) * SCALE, (LAT_TOP - lat) * SCALE];

// 把经纬度范围换算成带留白的 viewBox，并强制成指定宽高比
export function makeViewBox([lon0, lat0, lon1, lat1], aspect = 1.5) {
  const [west] = projectWorld([lon0, lat0]);
  const [, south] = projectWorld([lon0, lat0]);
  const [east] = projectWorld([lon1, lat1]);
  const [, north] = projectWorld([lon1, lat1]);

  let w = east - west;
  let h = south - north;
  let x = west;
  let y = north;

  if (w / h < aspect) {
    const nw = h * aspect;
    x -= (nw - w) / 2;
    w = nw;
  } else {
    const nh = w / aspect;
    y -= (nh - h) / 2;
    h = nh;
  }

  const pad = 0.055;
  x -= w * pad;
  y -= h * pad;
  w *= 1 + pad * 2;
  h *= 1 + pad * 2;

  return { x, y, w, h };
}
