import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell,
  PieChart, Pie, Legend,
  LineChart, Line,
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
} from "recharts";
import {
  churnModelData,
  sentimentModelData as rawSentimentData,
  fairnessData,
  featureImportance,
  sentimentDist,
} from "../data/portfolio";

// Pre-scale F1 for grouped bar chart
const sentimentModelData = rawSentimentData.map((d) => ({
  ...d,
  f1scaled: +(d.f1 * 100).toFixed(0),
}));

const PIE_COLORS = ["#8b5e3c", "#c4956a", "#e8c9a0"];

const tip = {
  contentStyle: {
    background: "#fff",
    border: "1px solid #e8d5c0",
    borderRadius: 10,
    fontSize: 12,
  },
  labelStyle: { color: "#2c1a0e", fontWeight: 600 },
};

// FairDiff radar — before vs after fairness
const fairnessRadar = [
  { axis: "Dem. Parity", before: 21, after: 4 },
  { axis: "Eq. Odds", before: 18, after: 6 },
  { axis: "Utility (AUC×100)", before: 85, after: 82 },
  { axis: "Col. Fidelity", before: 63, after: 85 },
];

export default function Analytics() {
  return (
    <section id="analytics" className="py-20 bg-[#faf6f1]">
      <div className="max-w-7xl mx-auto px-6">
        <p className="section-label">Real Project Metrics</p>
        <h2 className="section-title">Project Analytics</h2>
        <p className="text-sm text-[#a07850] mb-10 max-w-xl">
          Actual results from all three projects — model benchmarks, feature importance,
          training dynamics, and fairness metrics.
        </p>

        {/* ── ROW 1: Churn model accuracy + feature importance ── */}
        <div className="grid lg:grid-cols-2 gap-5 mb-5">

          {/* Churn model accuracy bar */}
          <div className="card">
            <p className="section-label">Churn Prediction</p>
            <p className="text-sm font-semibold text-[#2c1a0e] mb-1">
              Model Accuracy Comparison (%)
            </p>
            <p className="text-xs text-[#a07850] mb-4">
              7,043 rows · Telco dataset · DNN+NLP+GAN is best
            </p>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={churnModelData}
                  margin={{ top: 0, right: 8, left: -20, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0e6d8" vertical={false} />
                  <XAxis
                    dataKey="model"
                    tick={{ fontSize: 10, fill: "#a07850" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[70, 92]}
                    tick={{ fontSize: 11, fill: "#a07850" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    {...tip}
                    formatter={(v: unknown) => [`${v}%`, "Accuracy"]}
                  />
                  <Bar dataKey="accuracy" radius={[6, 6, 0, 0]}>
                    {churnModelData.map((_, i) => (
                      <Cell
                        key={i}
                        fill={i === churnModelData.length - 1 ? "#8b5e3c" : "#c4956a"}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            {/* Mini table */}
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-[#f0e6d8]">
                    {["Model", "Accuracy", "F1", "AUC"].map((h) => (
                      <th key={h} className="text-left text-[#a07850] pb-1.5 pr-4 font-semibold uppercase tracking-wide">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {churnModelData.map((r, i) => (
                    <tr
                      key={r.model}
                      className={`border-b border-[#f5ede0] last:border-0 ${i === churnModelData.length - 1 ? "font-semibold text-[#8b5e3c]" : "text-[#6b4c35]"}`}
                    >
                      <td className="py-1.5 pr-4">{r.model}</td>
                      <td className="py-1.5 pr-4">{r.accuracy}%</td>
                      <td className="py-1.5 pr-4">{r.f1}</td>
                      <td className="py-1.5">{r.auc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Feature importance */}
          <div className="card">
            <p className="section-label">Churn Prediction</p>
            <p className="text-sm font-semibold text-[#2c1a0e] mb-1">
              Feature Importance — Random Forest
            </p>
            <p className="text-xs text-[#a07850] mb-4">
              Top drivers of customer churn
            </p>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={featureImportance}
                  layout="vertical"
                  margin={{ top: 0, right: 16, left: 10, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0e6d8" horizontal={false} />
                  <XAxis
                    type="number"
                    tick={{ fontSize: 11, fill: "#a07850" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    dataKey="feature"
                    type="category"
                    tick={{ fontSize: 11, fill: "#a07850" }}
                    axisLine={false}
                    tickLine={false}
                    width={100}
                  />
                  <Tooltip
                    {...tip}
                    formatter={(v: unknown) => [(v as number).toFixed(2), "Importance"]}
                  />
                  <Bar dataKey="importance" fill="#c4956a" radius={[0, 6, 6, 0]}>
                    {featureImportance.map((_, i) => (
                      <Cell key={i} fill={i === 0 ? "#8b5e3c" : "#c4956a"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            {/* Key insight callout */}
            <div className="mt-4 bg-[#f5e6d3] border border-[#e8c9a0] rounded-xl px-4 py-3">
              <p className="text-xs font-semibold text-[#8b5e3c] mb-1">Key Finding</p>
              <p className="text-xs text-[#6b4c35] leading-relaxed">
                Month-to-month contracts drive <strong>3× higher churn</strong>.
                Lack of tech support adds <strong>2.4× risk</strong>.
                Electronic check payment → <strong>1.8× higher churn</strong>.
              </p>
            </div>
          </div>
        </div>

        {/* ── ROW 2: Sentiment model + distribution ── */}
        <div className="grid lg:grid-cols-3 gap-5 mb-5">

          {/* Sentiment model comparison */}
          <div className="card lg:col-span-2">
            <p className="section-label">Sentiment Analysis</p>
            <p className="text-sm font-semibold text-[#2c1a0e] mb-1">
              Model Performance — Accuracy & F1
            </p>
            <p className="text-xs text-[#a07850] mb-4">
              E-commerce reviews · TF-IDF + SMOTE · Ensemble is best
            </p>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={sentimentModelData}
                  margin={{ top: 0, right: 8, left: -20, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0e6d8" vertical={false} />
                  <XAxis
                    dataKey="model"
                    tick={{ fontSize: 11, fill: "#a07850" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[75, 92]}
                    tick={{ fontSize: 11, fill: "#a07850" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    {...tip}
                    formatter={(v: unknown) => [`${v}`, ""]}
                  />
                  <Legend wrapperStyle={{ fontSize: 11, color: "#a07850" }} />
                  <Bar dataKey="accuracy" name="Accuracy (%)" fill="#c4956a" radius={[6, 6, 0, 0]} />
                  <Bar
                    dataKey="f1scaled"
                    name="F1 Score (×100)"
                    fill="#8b5e3c"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-3 bg-[#f5e6d3] border border-[#e8c9a0] rounded-xl px-4 py-3">
              <p className="text-xs font-semibold text-[#8b5e3c] mb-1">Key Finding</p>
              <p className="text-xs text-[#6b4c35] leading-relaxed">
                Shipping issues appeared in <strong>48% of negative reviews</strong>.
                SMOTE improved neutral class F1 by <strong>~7%</strong>.
              </p>
            </div>
          </div>

          {/* Sentiment distribution pie */}
          <div className="card flex flex-col">
            <p className="section-label">Sentiment Analysis</p>
            <p className="text-sm font-semibold text-[#2c1a0e] mb-1">
              Class Distribution
            </p>
            <p className="text-xs text-[#a07850] mb-3">
              Positive-heavy dataset — SMOTE applied
            </p>
            <div className="flex-1 h-52">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sentimentDist}
                    cx="50%"
                    cy="42%"
                    innerRadius={42}
                    outerRadius={68}
                    dataKey="value"
                    paddingAngle={3}
                  >
                    {sentimentDist.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i]} />
                    ))}
                  </Pie>
                  <Tooltip
                    {...tip}
                    formatter={(v: unknown) => [`${v}%`, "Share"]}
                  />
                  <Legend wrapperStyle={{ fontSize: 11, color: "#a07850" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* ── ROW 3: FairDiff-EHR fairness metrics ── */}
        <div className="grid lg:grid-cols-3 gap-5 mb-5">

          {/* Fairness before/after bar */}
          <div className="card lg:col-span-2">
            <p className="section-label">FairDiff-EHR</p>
            <p className="text-sm font-semibold text-[#2c1a0e] mb-1">
              Fairness Metrics — Before vs After Adversarial Training
            </p>
            <p className="text-xs text-[#a07850] mb-4">
              MIMIC-III · ~8–12K patient sequences · Lower bias gap = better
            </p>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={fairnessData}
                  margin={{ top: 0, right: 8, left: -20, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0e6d8" vertical={false} />
                  <XAxis
                    dataKey="metric"
                    tick={{ fontSize: 10, fill: "#a07850" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "#a07850" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip {...tip} />
                  <Legend wrapperStyle={{ fontSize: 11, color: "#a07850" }} />
                  <Bar dataKey="without" name="Without Fairness" fill="#e8c9a0" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="with" name="With Fairness" fill="#8b5e3c" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-3 bg-[#f5e6d3] border border-[#e8c9a0] rounded-xl px-4 py-3">
              <p className="text-xs font-semibold text-[#8b5e3c] mb-1">Key Finding</p>
              <p className="text-xs text-[#6b4c35] leading-relaxed">
                Adversarial fairness reduced Demographic Parity gap by <strong>~81%</strong> (0.21 → 0.04).
                Mortality prediction AUC dropped only <strong>0.03</strong> — fairness and utility coexist.
              </p>
            </div>
          </div>

          {/* Fairness radar */}
          <div className="card flex flex-col">
            <p className="section-label">FairDiff-EHR</p>
            <p className="text-sm font-semibold text-[#2c1a0e] mb-1">
              Before vs After — Radar
            </p>
            <p className="text-xs text-[#a07850] mb-2">
              Bias gaps (lower = fairer) · Utility (higher = better)
            </p>
            <div className="flex-1 h-52">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={fairnessRadar}>
                  <PolarGrid stroke="#e8d5c0" />
                  <PolarAngleAxis dataKey="axis" tick={{ fontSize: 10, fill: "#8b6a50" }} />
                  <Radar
                    name="Without Fairness"
                    dataKey="before"
                    stroke="#e8c9a0"
                    fill="#e8c9a0"
                    fillOpacity={0.3}
                    strokeWidth={2}
                  />
                  <Radar
                    name="With Fairness"
                    dataKey="after"
                    stroke="#8b5e3c"
                    fill="#c4956a"
                    fillOpacity={0.25}
                    strokeWidth={2}
                  />
                  <Legend wrapperStyle={{ fontSize: 10, color: "#a07850" }} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* ── ROW 4: AUC comparison line + summary KPIs ── */}
        <div className="grid lg:grid-cols-3 gap-5">

          {/* AUC progression line chart */}
          <div className="card lg:col-span-2">
            <p className="section-label">Churn Prediction</p>
            <p className="text-sm font-semibold text-[#2c1a0e] mb-1">
              AUC-ROC Progression — Baseline to Best Model
            </p>
            <p className="text-xs text-[#a07850] mb-4">
              Each step adds a new technique — GAN augmentation gives the final boost
            </p>
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={churnModelData}
                  margin={{ top: 4, right: 8, left: -20, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0e6d8" />
                  <XAxis
                    dataKey="model"
                    tick={{ fontSize: 10, fill: "#a07850" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[0.78, 0.96]}
                    tick={{ fontSize: 11, fill: "#a07850" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    {...tip}
                    formatter={(v: unknown) => [String(v), "AUC-ROC"]}
                  />
                  <Line
                    type="monotone"
                    dataKey="auc"
                    stroke="#8b5e3c"
                    strokeWidth={2.5}
                    dot={{ fill: "#8b5e3c", r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Summary KPI cards */}
          <div className="flex flex-col gap-3">
            <p className="section-label pt-1">Summary</p>
            {[
              { label: "Churn — Best Accuracy", value: "87.5%", sub: "DNN + NLP + GAN" },
              { label: "Churn — AUC-ROC", value: "0.93", sub: "vs 0.81 baseline" },
              { label: "Sentiment — Accuracy", value: "87%", sub: "Ensemble model" },
              { label: "FairDiff — DP Gap ↓", value: "−81%", sub: "0.21 → 0.04" },
              { label: "FairDiff — Utility AUC", value: "0.82", sub: "Only −0.03 drop" },
            ].map((m) => (
              <div key={m.label} className="card-muted flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-[#2c1a0e]">{m.label}</p>
                  <p className="text-xs text-[#a07850]">{m.sub}</p>
                </div>
                <p className="text-lg font-bold text-[#8b5e3c] shrink-0">{m.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
