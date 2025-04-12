"use client";

import { useState } from "react";

interface QueryEditorProps {
  onRun: (sql: string) => void;
  isLoading: boolean;
  error?: string;
  executionMs?: number;
  rowCount?: number;
}

export default function QueryEditor({
  onRun,
  isLoading,
  error,
  executionMs,
  rowCount,
}: QueryEditorProps) {
  const [sql, setSql] = useState("");

  const handleRun = () => {
    if (sql.trim()) {
      onRun(sql);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // Ctrl/Cmd + Enter to run
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      handleRun();
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border">
      <div className="p-4">
        <textarea
          value={sql}
          onChange={(e) => setSql(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="SELECT * FROM ..."
          className="w-full h-32 font-mono text-sm p-3 border rounded-lg resize-y focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="flex items-center justify-between px-4 pb-4">
        <div className="flex items-center gap-4">
          <button
            onClick={handleRun}
            disabled={isLoading || !sql.trim()}
            className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? "Running..." : "Run Query"}
          </button>
          <span className="text-xs text-gray-400">Ctrl+Enter to run</span>
        </div>

        <div className="text-sm text-gray-500">
          {error && <span className="text-red-600">{error}</span>}
          {executionMs !== undefined && !error && (
            <span>
              {rowCount} rows in {executionMs}ms
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
