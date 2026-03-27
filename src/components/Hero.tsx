import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer,
} from "recharts";
import { personal, radarData, stackProficiency } from "../data/portfolio";

const kpis = [
  { label: "Projects", value: "3", sub: "ML & AI" },
  { label: "Best Accuracy", value: "87.5%", sub: "Churn Model" },
  { label: "Best AUC-ROC", value: "0.93", sub: "DNN + NLP + GAN" },
  { label: "CGPA", value: "8.5+", sub: "B.E. Comp. Engg." },
];

export default function Hero() {
  return (
    <section id="hero" className="pt-14 bg-[#faf6f1]">
      {/* Status bar */}
      <div className="bg-[#f5ede0] border-b border-[#e8d5c0] px-6 py-2 flex flex-wrap items-center gap-3">
        <span className="flex items-center gap-1.5 text-xs text-[#8b6a50]">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          Available for Internships
        </span>
        <span className="text-[#d4b896] text-xs hidden sm:inline">·</span>
        <span className="text-xs text-[#8b6a50]">{personal.location}</span>
        <span className="text-[#d4b896] text-xs hidden sm:inline">·</span>
        <span className="text-xs text-[#8b6a50]">{personal.education.college}</span>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">

        {/* Row 1 — Identity + About + Quick links */}
        <div className="grid lg:grid-cols-3 gap-5 mb-5">

          {/* Identity card */}
          <div className="card flex flex-col justify-between gap-5">
            <div>
              <p className="section-label">Portfolio · {new Date().getFullYear()}</p>
              <h1 className="text-4xl font-bold text-[#2c1a0e] leading-tight mb-2">
                Vedant<br />
                <span className="text-[#8b5e3c]">Paranjape</span>
              </h1>
              <p className="text-xs text-[#8b6a50] font-medium tracking-wide">
                Aspiring Data Scientist · ML & Analytics
              </p>
              <p className="text-xs text-[#a07850] mt-1">
                {personal.education.degree} · {personal.education.college}
              </p>
            </div>

            <p className="text-sm text-[#6b4c35]/80 leading-relaxed">
              Third-year Computer Engineering student building end-to-end ML systems —
              from churn prediction and NLP pipelines to fair synthetic EHR generation
              using diffusion models. Interned at <strong>L&T</strong> as a Software Developer.
            </p>

            <div className="flex flex-wrap gap-2">
              <a href="#projects" className="btn-primary text-xs px-4 py-2">View Projects</a>
              <a href="/resume.pdf" download className="btn-outline text-xs px-4 py-2">Resume</a>
              <a
                href={personal.github}
                target="_blank" rel="noopener noreferrer"
                className="btn-outline text-xs px-4 py-2 flex items-center gap-1.5"
              >
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                GitHub
              </a>
              <a
                href={personal.linkedin}
                target="_blank" rel="noopener noreferrer"
                className="btn-outline text-xs px-4 py-2 flex items-center gap-1.5"
              >
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>
            </div>
          </div>

          {/* Skill radar */}
          <div className="card flex flex-col gap-2">
            <p className="section-label">Skill Radar</p>
            <p className="text-sm font-semibold text-[#2c1a0e]">Proficiency Overview</p>
            <div className="flex-1 h-56">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#e8d5c0" />
                  <PolarAngleAxis dataKey="skill" tick={{ fontSize: 11, fill: "#8b6a50" }} />
                  <Radar dataKey="value" stroke="#8b5e3c" fill="#c4956a" fillOpacity={0.25} strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Education + Certs + Experience */}
          <div className="card flex flex-col gap-4">
            <div>
              <p className="section-label">Education</p>
              <p className="text-sm font-semibold text-[#2c1a0e]">{personal.education.degree}</p>
              <p className="text-xs text-[#a07850] mt-0.5">{personal.education.college}</p>
              <div className="flex gap-2 mt-2 flex-wrap">
                <span className="tag">CGPA {personal.education.cgpa}</span>
                <span className="tag">Grad. {personal.education.graduation}</span>
              </div>
            </div>

            <div className="border-t border-[#f0e6d8] pt-3">
              <p className="section-label">Experience</p>
              {personal.experience.map((e) => (
                <div key={e.role} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8b5e3c] shrink-0 mt-1.5" />
                  <div>
                    <p className="text-xs font-semibold text-[#2c1a0e]">{e.role}</p>
                    <p className="text-xs text-[#a07850]">{e.company} · {e.duration}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-[#f0e6d8] pt-3">
              <p className="section-label">Certifications</p>
              {personal.certifications.map((c) => (
                <div key={c} className="flex items-start gap-2 mt-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c4956a] shrink-0 mt-1.5" />
                  <p className="text-xs text-[#6b4c35]">{c}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* KPI row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
          {kpis.map((k) => (
            <div key={k.label} className="metric-card">
              <p className="text-2xl font-bold text-[#8b5e3c]">{k.value}</p>
              <p className="text-sm font-semibold text-[#2c1a0e]">{k.label}</p>
              <p className="text-xs text-[#a07850]">{k.sub}</p>
            </div>
          ))}
        </div>

        {/* Tech stack bars */}
        <div className="card">
          <p className="section-label">Tech Stack</p>
          <p className="text-sm font-semibold text-[#2c1a0e] mb-4">Core Technologies</p>
          <div className="grid sm:grid-cols-2 gap-x-10 gap-y-3">
            {stackProficiency.map((s) => (
              <div key={s.name}>
                <div className="flex justify-between text-xs text-[#8b6a50] mb-1">
                  <span>{s.name}</span><span>{s.pct}%</span>
                </div>
                <div className="h-1.5 bg-[#f0e6d8] rounded-full overflow-hidden">
                  <div className="h-full bg-[#c4956a] rounded-full" style={{ width: `${s.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
