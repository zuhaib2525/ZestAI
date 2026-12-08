import { cp, mkdir } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const project = process.cwd();
const standalone = path.join(project, ".next", "standalone");
await mkdir(path.join(standalone, ".next"), { recursive: true });
await cp(path.join(project, ".next", "static"), path.join(standalone, ".next", "static"), { recursive: true, force: true });
await cp(path.join(project, "public"), path.join(standalone, "public"), { recursive: true, force: true });
process.env.HOSTNAME ??= "0.0.0.0";
process.env.PORT ??= "3000";
await import(pathToFileURL(path.join(standalone, "server.js")).href);
