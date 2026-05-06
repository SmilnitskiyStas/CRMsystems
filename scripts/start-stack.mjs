import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, "..");

const webPort = process.env.WEB_PORT ?? "3097";
const apiPort = process.env.API_PORT ?? "4000";

const children = [];
let shuttingDown = false;

function startProcess(name, args, options = {}) {
  const child = spawn(process.execPath, args, {
    cwd: repoRoot,
    stdio: "pipe",
    env: {
      ...process.env,
      ...options.env,
    },
  });

  child.stdout.on("data", (chunk) => {
    process.stdout.write(`[${name}] ${chunk}`);
  });

  child.stderr.on("data", (chunk) => {
    process.stderr.write(`[${name}] ${chunk}`);
  });

  child.on("exit", (code, signal) => {
    const reason = signal ? `signal ${signal}` : `code ${code}`;
    console.log(`[${name}] exited with ${reason}`);

    if (!shuttingDown) {
      shutdown(name);
    }
  });

  children.push({ name, child });
  return child;
}

function shutdown(trigger = "manual") {
  if (shuttingDown) {
    return;
  }

  shuttingDown = true;
  console.log(`[stack] shutting down all services (trigger: ${trigger})`);

  for (const entry of children) {
    if (!entry.child.killed) {
      entry.child.kill("SIGINT");
    }
  }

  setTimeout(() => {
    for (const entry of children) {
      if (!entry.child.killed) {
        entry.child.kill("SIGTERM");
      }
    }
    process.exit(0);
  }, 1200);
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

console.log(`[stack] starting web on port ${webPort}`);
startProcess("web", ["apps/web/scripts/serve-static.mjs", "out", webPort], {
  env: {
    PORT: webPort,
  },
});

console.log(`[stack] starting api on port ${apiPort}`);
startProcess("api", ["apps/api/src/server.mjs"], {
  env: {
    API_PORT: apiPort,
    API_BASE_URL: process.env.API_BASE_URL ?? `http://localhost:${apiPort}`,
    APP_BASE_URL: process.env.APP_BASE_URL ?? `http://localhost:${webPort}`,
  },
});
