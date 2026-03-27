import { projects } from "../data/portfolio";

// Concise project card — problem, model, key insights, results only
function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  return (
    <div className="card hover:shadow-md transition-shadow duration-200">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <span className="text-3xl font-bold text-[#e8c9a0] font-mono leading-none select-none">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className="text-base font-bold text-[#2c1a0e]">{project.title}</h3>
            <div className="flex flex-wrap gap-1.5 mt-1.5">
              {project.tags.map((t) => <span key={t} className="tag">{t}</span>)}
            </div>
          </div>
        </div>
        <a
          href={project.github}
          target="_blank" rel="noopener noreferrer"
          className="shrink-0 flex items-center gap-1.5 text-xs text-[#8b5e3c] hover:text-[#2c1a0e]
                     border border-[#e8c9a0] hover:border-[#c4956a] rounded-lg px-3 py-2
                     bg-[#fdf6ee] hover:bg-[#f5e6d3] transition-all"
        >
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
          </svg>
          Code
        </a>
      </div>

      <div className="border-t border-[#f0e6d8] mb-4" />

      <div className="grid md:grid-cols-2 gap-5">
        {/* Left — problem + approach */}
        <div className="space-y-3">
          <div>
            <p className="section-label">Problem</p>
            <p className="text-sm text-[#6b4c35]/80 leading-relaxed">{project.problem}</p>
          </div>
          <div>
            <p className="section-label">Approach</p>
            <p className="text-sm text-[#6b4c35]/80 leading-relaxed">{project.model}</p>
          </div>
        </div>

        {/* Right — insights + results */}
        <div className="space-y-3">
          <div className="card-muted">
            <p className="section-label">Key Insights</p>
            <ul className="space-y-1.5">
              {project.insights.slice(0, 3).map((ins, i) => (
                <li key={i} className="flex gap-2 text-sm text-[#6b4c35]/80">
                  <span className="text-[#c4956a] shrink-0 font-bold">·</span>{ins}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#f5e6d3] border border-[#e8c9a0] rounded-xl p-4">
            <p className="section-label">Results</p>
            <p className="text-sm text-[#2c1a0e] font-medium leading-relaxed">{project.results}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-[#f5ede0]">
      <div className="max-w-7xl mx-auto px-6">
        <p className="section-label">Case Studies</p>
        <h2 className="section-title">Projects</h2>
        <p className="text-sm text-[#a07850] mb-8 max-w-xl">
          Three end-to-end ML & AI projects with documented methodology and measurable outcomes.
        </p>
        <div className="grid gap-5">
          {projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
        </div>
      </div>
    </section>
  );
}
