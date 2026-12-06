"use strict";
const fs = require("node:fs");
const path = require("node:path");
const root = process.cwd();
if (fs.existsSync(path.join(root, "acquisition"))) throw new Error("The acquisition page was removed and must not return.");
const sitemap = fs.readFileSync(path.join(root, "sitemap.xml"), "utf8");
if (/humanoidbehavior\.com\/acquisition\//i.test(sitemap)) throw new Error("Sitemap must not list the acquisition page.");
console.log("Public availability policy passed.");
