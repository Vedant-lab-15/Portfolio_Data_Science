// Dashboard placeholder — dark premium style
export default function Dashboard() {
  return (
    <section id="dashboard" className="py-24 bg-[#0f0a06]">
      <div className="max-w-6xl mx-auto px-6">
        <p className="section-label">Live Analytics</p>
        <h2 className="section-title">Interactive Dashboards</h2>
        <p className="text-sm text-amber-400/50 mb-12 max-w-xl">
          Streamlit-powered dashboards for exploring project data interactively.
        </p>

        <div className="grid sm:grid-cols-2 gap-6">
          {[
            {
              title: "Churn Analysis Dashboard",
              desc: "Explore churn rates by segment, feature importance charts, and model performance metrics interactively.",
              metrics: ["87% Accuracy", "AUC 0.91", "7K+ Records"],
            },
            {
              title: "Sentiment Trends Explorer",
              desc: "Visualize sentiment distribution over time, word clouds, and model confidence scores across review categories.",
              metrics: ["93% Accuracy", "BERT Model", "Multi-class"],
            },
          ].map((dash) => (
            <div key={dash.title} className="card border-dashed border-amber-800/30 flex flex-col gap-4">
              {/* Fake browser chrome */}
              <div className="bg-amber-900/20 rounded-lg px-4 py-2.5 flex items-center gap-2 border border-amber-900/30">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                </div>
                <span className="ml-2 text-xs text-amber-600 font-mono">localhost:8501</span>
              </div>

              {/* Placeholder screen */}
              <div className="bg-amber-950/30 border border-amber-900/20 rounded-lg h-32 flex flex-col items-center justify-center gap-2">
                <div className="flex gap-2">
                  {[40, 65, 45, 80, 55, 70].map((h, i) => (
                    <div
                      key={i}
                      className="w-4 rounded-sm bg-amber-700/40"
                      style={{ height: `${h}%`, maxHeight: "48px", minHeight: "8px" }}
                    />
                  ))}
                </div>
                <p className="text-amber-700 text-xs font-mono mt-2">[ Interactive dashboards coming soon ]</p>
              </div>

              <div>
                <p className="font-semibold text-amber-200 text-sm mb-1">{dash.title}</p>
                <p className="text-xs text-amber-400/60 leading-relaxed">{dash.desc}</p>
              </div>

              <div className="flex gap-2 flex-wrap">
                {dash.metrics.map((m) => (
                  <span key={m} className="tag">{m}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
