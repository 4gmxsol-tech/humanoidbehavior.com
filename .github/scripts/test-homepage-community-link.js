const fs = require("node:fs");
const html = fs.readFileSync("index.html", "utf8");
const assert = (condition, message) => { if (!condition) throw new Error(message); };

assert(!/discord\.gg\//i.test(html), "The dead Discord invite must not return to the homepage.");
assert(!/aria-label="Join the Domainzax Discord community"/i.test(html), "The floating overlay label must be removed.");

for (const [href, label] of [
  ['href="login.html"', "Run your first benchmark"],
  ['href="behaviors.html"', "Explore behavior library"],
  ['href="pricing.html"', "View plans"],
  ['href="contact.html"', "Contact"]
]) {
  assert(html.includes(href), "Primary conversion path is missing: " + label);
}
console.log("Homepage conversion focus and no dead community link: PASS");
