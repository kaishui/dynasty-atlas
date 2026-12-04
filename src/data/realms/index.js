import rome from './rome.js';
import islam from './islam.js';
import france from './france.js';
import britain from './britain.js';
import japan from './japan.js';
import india from './india.js';
import russia from './russia.js';

// 列国志：按地区分卷，每卷一串时期
export const REALMS = [rome, islam, france, britain, japan, india, russia];

export const REALM_BY_ID = Object.fromEntries(REALMS.map((r) => [r.id, r]));

export const REALM_PERIOD_TOTAL = REALMS.reduce((n, r) => n + r.periods.length, 0);

export const DEFAULT_REALM = REALMS[0].id;

export function getPeriod(realmId, periodId) {
  const realm = REALM_BY_ID[realmId] || REALMS[0];
  return realm.periods.find((p) => p.id === periodId) || realm.periods[0];
}
