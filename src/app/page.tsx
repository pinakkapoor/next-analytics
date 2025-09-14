"use client";

import { useState } from "react";
import QueryEditor from "@/components/QueryEditor";
import DataTable from "@/components/DataTable";
import ChartBuilder from "@/components/ChartBuilder";

interface QueryResult {
  columns: string[];
  rows: Record<string, unknown>[];
  rowCount: number;
  executionMs: number;
}

export default function Home() {
  const [result, setResult] = useState<QueryResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const [activeTab, setActiveTab] = useState<"table" | "chart">("table");

  const handleRunQuery = async (sql: string) => {
    setIsLoading(true);
    setError(undefined);

    try {
      const res = await fetch("/api/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sql }),
      });

      if (!res.ok) {
        const err = await res.json();
        setError(err.error || "Query failed");
        return;
      }

      const data = await res.json();
      setResult(data);
    } catch (e) {
      setError("Failed to connect to server");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-2xl font-bold">next-analytics</h1>
        <p className="text-gray-600 mt-1">
          connect your database, write queries, build charts
        </p>
      </header>

      {/* query editor */}
      <div className="mb-6">
        <QueryEditor
          onRun={handleRunQuery}
          isLoading={isLoading}
          error={error}
          executionMs={result?.executionMs}
          rowCount={result?.rowCount}
        />
      </div>

      {/* results */}
      {result && (
        <>
          {/* tabs */}
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setActiveTab("table")}
              className={`px-3 py-1.5 text-sm rounded-lg ${
                activeTab === "table"
                  ? "bg-blue-100 text-blue-700 font-medium"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              Table
            </button>
            <button
              onClick={() => setActiveTab("chart")}
              className={`px-3 py-1.5 text-sm rounded-lg ${
                activeTab === "chart"
                  ? "bg-blue-100 text-blue-700 font-medium"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              Chart
            </button>
          </div>

          {activeTab === "table" ? (
            <DataTable columns={result.columns} rows={result.rows} />
          ) : (
            <ChartBuilder data={result.rows} columns={result.columns} />
          )}
        </>
      )}
    </main>
  );
}
