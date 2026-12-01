// node iletisim-api/test.mjs
import assert from "node:assert/strict";
import { dogrula } from "./src/index.js";

const iyi = { name: "Ali", email: "a@b.co", company: "", subject: "Konu", message: "Merhaba dünya", kvkk: true };
assert.equal(dogrula(iyi).email, "a@b.co");
assert.equal(dogrula({ ...iyi, subject: "a\r\nBcc: x" }).subject, "a Bcc: x");
for (const kotu of [null, {}, { ...iyi, kvkk: false }, { ...iyi, email: "a@b" }, { ...iyi, email: "a@b.co,c@d.co" }, { ...iyi, message: "" }, { ...iyi, message: "x".repeat(5001) }, { ...iyi, name: 5 }])
  assert.equal(dogrula(kotu), null, JSON.stringify(kotu)?.slice(0, 60));
console.log("iletisim-api: PASS");
