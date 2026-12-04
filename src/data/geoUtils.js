// 点是否在多边形内（射线法），坐标均为 [lon, lat]
export function pointInRing([x, y], ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    const intersect = yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

export function inDynasty([lon, lat], dynasty) {
  return dynasty.territory.some((ring) => pointInRing([lon, lat], ring));
}
