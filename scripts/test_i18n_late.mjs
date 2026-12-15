// The Vietnamese fallback for copy that never reaches tx() (frontend/src/i18n/late.js): whole strings and patterns only.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { makeLookup } from "../frontend/src/i18n/late.js";

const read = (f) => JSON.parse(readFileSync(new URL(`../frontend/src/${f}`, import.meta.url), "utf8"));
const { exact, patterns } = read("i18n/vi-late.json");
const look = makeLookup(exact, patterns, read("locales/vi.json"));

assert.equal(look("Not signed in"), "Chưa đăng nhập");
assert.equal(look("  Not signed in "), "  Chưa đăng nhập ", "spacing around the text stays");
assert.equal(look("40 pages"), "40 trang");
assert.equal(look("1 of 7"), "1/7");
assert.equal(look("Chưa có khối lượng cho Paint, Doors."), "Chưa có khối lượng cho Sơn, Cửa đi.");
assert.equal(look("GACH-01"), null, "a person's own tag is left alone");
assert.equal(look("Nhà mẫu 2 phòng ngủ"), null);
assert.equal(look("12,5 m²"), null);
for (const [re, to] of patterns) { new RegExp(re); assert.ok(/[$\p{L}{]/u.test(to)); }
for (const [k, v] of Object.entries(exact)) {
  assert.ok(v.trim(), `empty: ${k}`);
  const again = look(v);
  assert.ok(again === null || look(again) === null, `must settle, not loop: ${k} -> ${v} -> ${again}`);
}
console.log(`i18n late ok (${Object.keys(exact).length} strings, ${patterns.length} patterns)`);
