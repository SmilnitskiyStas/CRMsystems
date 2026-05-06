import mysql from "mysql2/promise";
import { loadApiEnv } from "./load-env.mjs";

loadApiEnv();

const DB_HOST = process.env.DB_HOST ?? "";
const DB_PORT = Number(process.env.DB_PORT ?? 3306);
const DB_NAME = process.env.DB_NAME ?? "";
const DB_USER = process.env.DB_USER ?? "";
const DB_PASSWORD = process.env.DB_PASSWORD ?? "";
const DB_SSL = (process.env.DB_SSL ?? "no").toLowerCase() === "yes";

function assertDbConfig() {
  const required = [
    ["DB_HOST", DB_HOST],
    ["DB_NAME", DB_NAME],
    ["DB_USER", DB_USER],
    ["DB_PASSWORD", DB_PASSWORD],
  ];

  const missing = required.filter(([, value]) => !value).map(([key]) => key);

  if (missing.length > 0) {
    throw new Error(`Missing database configuration: ${missing.join(", ")}`);
  }
}

export function getDbConfigSummary() {
  return {
    host: DB_HOST,
    port: DB_PORT,
    database: DB_NAME,
    user: DB_USER,
    ssl: DB_SSL,
  };
}

export async function testDatabaseConnection() {
  assertDbConfig();

  const connection = await mysql.createConnection({
    host: DB_HOST,
    port: DB_PORT,
    database: DB_NAME,
    user: DB_USER,
    password: DB_PASSWORD,
    ssl: DB_SSL ? {} : undefined,
    connectTimeout: 10000,
  });

  try {
    const [rows] = await connection.query(
      "SELECT DATABASE() AS database_name, VERSION() AS server_version, NOW() AS server_time",
    );
    const firstRow = Array.isArray(rows) ? rows[0] : null;

    return {
      ok: true,
      database: firstRow?.database_name ?? DB_NAME,
      serverVersion: firstRow?.server_version ?? "unknown",
      serverTime: firstRow?.server_time ?? null,
    };
  } finally {
    await connection.end();
  }
}
