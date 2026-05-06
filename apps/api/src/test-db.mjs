import { getDbConfigSummary, testDatabaseConnection } from "./db.mjs";

try {
  const summary = getDbConfigSummary();
  const result = await testDatabaseConnection();

  console.log(
    JSON.stringify(
      {
        ok: true,
        config: summary,
        result,
      },
      null,
      2,
    ),
  );
} catch (error) {
  console.error(
    JSON.stringify(
      {
        ok: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      null,
      2,
    ),
  );
  process.exit(1);
}
