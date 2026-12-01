// node iletisim-api/test.mjs
import assert from "node:assert/strict";
import { dogrula, hizDogrula } from "./src/index.js";

const iyi = { name: "Ali", email: "a@b.co", company: "", subject: "Konu", message: "Merhaba dünya", kvkk: true };
assert.equal(dogrula(iyi).email, "a@b.co");
assert.equal(dogrula({ ...iyi, subject: "a\r\nBcc: x" }).subject, "a Bcc: x");
for (const kotu of [null, {}, { ...iyi, kvkk: false }, { ...iyi, email: "a@b" }, { ...iyi, email: "a@b.co,c@d.co" }, { ...iyi, message: "" }, { ...iyi, message: "x".repeat(5001) }, { ...iyi, name: 5 }])
  assert.equal(dogrula(kotu), null, JSON.stringify(kotu)?.slice(0, 60));
assert.deepEqual(hizDogrula({ yol: "/en", lcp: 1200, inp: 0, cls: 0.01, mobil: true }), ["/en", 1200, 0, 0.01, 1]);
for (const kotu of [null, {}, { yol: "x", lcp: 1, inp: 0, cls: 0 }, { yol: "/", lcp: "1", inp: 0, cls: 0 }, { yol: "/", lcp: -1, inp: 0, cls: 0 }])
  assert.equal(hizDogrula(kotu), null);
console.log("iletisim-api: PASS");
