const fs = require("fs");
const path = require("path");

const distDir = path.join(__dirname, "..", "dist");
fs.mkdirSync(distDir, { recursive: true });

const bundleContent = fs.readFileSync(path.join(__dirname, "calculator.js"), "utf8");
fs.writeFileSync(path.join(distDir, "bundle.js"), bundleContent, "utf8");

const manifest = {
  project: "node-ci-reliability-demo",
  nodeVersion: process.version,
  builtAt: new Date().toISOString(),
  artifacts: ["bundle.js"]
};
fs.writeFileSync(path.join(distDir, "build-manifest.json"), JSON.stringify(manifest, null, 2), "utf8");

console.log("Build completed");
