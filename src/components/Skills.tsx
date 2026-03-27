import { skills } from "../data/portfolio";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer } from "recharts";

const radarData = [
  { skill: "Python", value: 90 },
  { skill: "ML", value: 82 },
  { skill: "SQL", value: 75 },
  { skill: "NLP", value: 78 },
  { skill: "Viz", value: 70 },
  { skill: "Stats", value: 72 },
];

const icons: Record<string, string> = {
  Programming: "⌨️", "Data Analysis": "📊", Visualization: "📈",
  Databases: "🗄️", "Machine Learning": "🤖", Web: "🌐",
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-[#faf6f1]">
      <div className="max-w-7xl mx-auto px-6">
        <p className="section-label">Technical Toolkit</p>
        <h2 className="section-title">Skills</h2>
        <p className="text-sm text-[#a07850] mb-10 max-w-xl">Core technologies across the data science stack.</p>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Skill cards */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
            {skills.map((g) => (
              <div key={g.category} className="card hover:shadow-md transition-shadow">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-lg">{icons[g.category] ?? "◆"}</span>
                  <p className="text-xs font-semibold text-[#8b6a50] uppercase tracking-widest">{g.category}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((item) => <span key={item} className="tag">{item}</span>)}
                </div>
              </div>
            ))}
          </div>

          {/* Radar */}
          <div className="card flex flex-col">
            <p className="section-label">Proficiency</p>
            <p className="text-sm font-semibold text-[#2c1a0e] mb-2">Skill Radar</p>
            <div className="flex-1 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#e8d5c0" />
                  <PolarAngleAxis dataKey="skill" tick={{ fontSize: 11, fill: "#8b6a50" }} />
                  <Radar dataKey="value" stroke="#8b5e3c" fill="#c4956a" fillOpacity={0.25} strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
