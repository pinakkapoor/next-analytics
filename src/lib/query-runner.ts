/**
 * executes SQL queries against configured data sources.
 *
 * right now only supports the local SQLite database via Prisma raw queries.
 * the interface is designed to be extended for Postgres and BigQuery.
 */

import { prisma } from "./db";

export interface QueryResult {
  columns: string[];
  rows: Record<string, unknown>[];
  rowCount: number;
  executionMs: number;
}

export async function runQuery(sql: string): Promise<QueryResult> {
  const start = performance.now();

  try {
    // Prisma raw query — returns array of objects
    const rows = (await prisma.$queryRawUnsafe(sql)) as Record<
      string,
      unknown
    >[];
    const executionMs = Math.round(performance.now() - start);

    const columns = rows.length > 0 ? Object.keys(rows[0]) : [];

    return {
      columns,
      rows,
      rowCount: rows.length,
      executionMs,
    };
  } catch (error) {
    throw new Error(
      `Query failed: ${error instanceof Error ? error.message : "unknown error"}`
    );
  }
}

export function validateQuery(sql: string): { valid: boolean; error?: string } {
  const trimmed = sql.trim().toUpperCase();

  // only allow SELECT for now (read-only)
  if (!trimmed.startsWith("SELECT") && !trimmed.startsWith("WITH")) {
    return { valid: false, error: "Only SELECT queries are allowed" };
  }

  // basic injection prevention
  const dangerous = ["DROP", "DELETE", "INSERT", "UPDATE", "ALTER", "TRUNCATE"];
  for (const keyword of dangerous) {
    // check if it's a statement (not inside a string or column name)
    const pattern = new RegExp(`\\b${keyword}\\b`, "i");
    if (pattern.test(sql) && !trimmed.startsWith("SELECT")) {
      return { valid: false, error: `${keyword} statements are not allowed` };
    }
  }

  return { valid: true };
}
