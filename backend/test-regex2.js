const raw = '+262 118,58 € 3 191,09 €  110,95 €';
const matches = [...raw.matchAll(/(?:^|[^\d,])((?:[+-]\s?)?(?:\d{1,3}(?:\s\d{3})*|\d+),\d{2})\s*€/g)];
console.log(matches.map(m => m[1]));
//# sourceMappingURL=test-regex2.js.map