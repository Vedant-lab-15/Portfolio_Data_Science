import { useState } from "react";
import { sqlTables } from "../data/portfolio";

const SUGGESTED = [
  "SELECT * FROM projects;",
  "SELECT * FROM skills;",
  "SELECT * FROM education;",
  "SELECT * FROM certifications;",
  "SELECT * FROM experience;",
  "SELECT title, accuracy, auc FROM projects;",
  "SELECT skill, level FROM skills WHERE category = 'Machine Learning';",
];

function parseQuery(raw: string): { columns: string[]; rows: Record<string, string>[] } | { error: string } {
  const query = raw.trim().replace(/;$/, "").toLowerCase();
  if (!query.startsWith("select")) return { error: "Only SELECT queries are supported." };
  const fromMatch = query.match(/from\s+(\w+)/);
  if (!fromMatch) return { error: "Missing FROM clause." };
  const tableName = fromMatch[1];
  const tableData = sqlTables[tableName];
  if (!tableData) return { error: `Table '${tableName}' not found. Available: ${Object.keys(sqlTables).join(", ")}` };
  const colSection = query.slice(6, query.indexOf("from")).trim();
  const allColumns = Object.keys(tableData[0]);
  let selectedCols = colSection === "*" ? allColumns : colSection.split(",").map((c) => c.trim());
  const invalid = selectedCols.filter((c) => !allColumns.includes(c));
  if (invalid.length) return { error: `Unknown column(s): ${invalid.join(", ")}` };
  let rows = [...tableData];
  const whereMatch = query.match(/where\s+(\w+)\s*=\s*'([^']+)'/);
  if (whereMatch) {
    const [, col, val] = whereMatch;
    if (!allColumns.includes(col)) return { error: `Unknown column: '${col}'` };
    rows = rows.filter((r) => r[col]?.toLowerCase() === val.toLowerCase());
  }
  return {
    columns: selectedCols,
    rows: rows.map((r) => { const f: Record<string, string> = {}; selectedCols.forEach((c) => (f[c] = r[c] ?? "")); return f; }),
  };
}

export default function SqlMode() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<ReturnType<typeof parseQuery> | null>(null);
  const [history, setHistory] = useState<string[]>([]);

  function run(q?: string) {
    const query = q ?? input;
    if (!query.trim()) return;
    setResult(parseQuery(query));
    setHistory((p) => [query, ...p.slice(0, 4)]);
    if (q) setInput(q);
  }

  return (
    <section id="sql" className="py-20 bg-[#f5ede0]">
      <div className="max-w-7xl mx-auto px-6">
        <p className="section-label">Interactive</p>
        <h2 className="section-title">SQL Query Mode</h2>
        <p className="text-sm text-[#a07850] mb-8 max-w-xl">
          Query my portfolio data using SQL. Supports SELECT, WHERE, and column filtering.
        </p>

        <div className="card max-w-4xl">
          {/* Chrome bar */}
          <div className="bg-[#f5ede0] border border-[#e8d5c0] rounded-xl px-4 py-2.5 flex items-center gap-3 mb-5">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
            </div>
            <span className="text-xs text-[#a07850] font-mono ml-1">portfolio.db</span>
          </div>

          {/* Suggestions */}
          <div className="mb-4">
            <p className="text-xs text-[#a07850] mb-2">Suggested queries:</p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTED.map((q) => (
                <button key={q} onClick={() => run(q)}
                  className="text-xs font-mono bg-[#fdf6ee] border border-[#e8c9a0] text-[#8b5e3c]
                             hover:bg-[#f5e6d3] hover:border-[#c4956a] px-3 py-1.5 rounded-lg transition-all">
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="flex gap-2 mb-5">
            <div className="flex-1 flex items-center gap-2 bg-[#fdf6ee] border border-[#e8d5c0] rounded-lg px-4 py-2.5 focus-within:border-[#c4956a] transition-colors">
              <span className="text-[#c4956a] font-mono text-sm">›</span>
              <input type="text" value={input} onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && run()}
                placeholder="SELECT * FROM projects;"
                className="flex-1 font-mono text-sm bg-transparent text-[#2c1a0e] placeholder-[#c4956a]/50 focus:outline-none"
                aria-label="SQL query input" />
            </div>
            <button onClick={() => run()} className="btn-primary text-xs px-4">Run ↵</button>
          </div>

          {/* Output */}
          {result && (
            <div className="border-t border-[#f0e6d8] pt-4">
              {"error" in result ? (
                <p className="text-sm text-red-500 font-mono bg-red-50 border border-red-100 rounded-lg px-4 py-3">
                  ⚠ {result.error}
                </p>
              ) : result.rows.length === 0 ? (
                <p className="text-sm text-[#a07850] font-mono">-- 0 rows returned</p>
              ) : (
                <>
                  <p className="text-xs text-[#a07850] font-mono mb-3">
                    -- {result.rows.length} row{result.rows.length !== 1 ? "s" : ""} returned
                  </p>
                  <div className="overflow-x-auto rounded-xl border border-[#e8d5c0]">
                    <table className="w-full text-xs font-mono">
                      <thead className="bg-[#f5ede0]">
                        <tr>
                          {result.columns.map((col) => (
                            <th key={col} className="text-left text-[#8b6a50] uppercase tracking-wider px-4 py-2.5 font-semibold border-b border-[#e8d5c0]">
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {result.rows.map((row, i) => (
                          <tr key={i} className="border-b border-[#f0e6d8] last:border-0 hover:bg-[#fdf6ee]">
                            {result.columns.map((col) => (
                              <td key={col} className="px-4 py-2.5 text-[#2c1a0e]">{row[col]}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </div>
          )}

          {/* History */}
          {history.length > 0 && (
            <div className="mt-4 pt-4 border-t border-[#f0e6d8]">
              <p className="text-xs text-[#a07850] mb-2">Recent:</p>
              <div className="flex flex-wrap gap-3">
                {history.map((q, i) => (
                  <button key={i} onClick={() => run(q)} className="text-xs font-mono text-[#c4956a] hover:text-[#8b5e3c] transition-colors">
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
