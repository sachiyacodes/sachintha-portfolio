const path = require("node:path");
const { spawnSync } = require("node:child_process");
const Module = require("node:module");

const localModules = path.resolve(__dirname, "../node_modules");
const modulesRoot = process.env.SW_SHARED_NODE_MODULES || localModules;
const nextBin = path.join(modulesRoot, "next", "dist", "bin", "next");

process.env.NODE_PATH = [modulesRoot, process.env.NODE_PATH].filter(Boolean).join(path.delimiter);
Module._initPaths();

const result = spawnSync(process.execPath, [nextBin, ...process.argv.slice(2)], {
  cwd: path.resolve(__dirname, ".."),
  env: process.env,
  stdio: "inherit",
});

if (result.error) {
  console.error(`Could not start Next.js from ${nextBin}: ${result.error.message}`);
  console.error("Run npm install in this project, or set SW_SHARED_NODE_MODULES to a compatible node_modules folder.");
  process.exit(1);
}

process.exit(result.status ?? 1);
