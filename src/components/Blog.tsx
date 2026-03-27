import { blogPosts } from "../data/portfolio";

export default function Blog() {
  return (
    <section id="blog" className="py-20 bg-[#faf6f1]">
      <div className="max-w-7xl mx-auto px-6">
        <p className="section-label">Thoughts & Learnings</p>
        <h2 className="section-title">Blog</h2>
        <p className="text-sm text-[#a07850] mb-10 max-w-xl">
          Writing about data science, ML workflows, and lessons from real projects.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {blogPosts.map((post, i) => (
            <article key={post.id} className="card flex flex-col gap-3">
              <span className="text-4xl font-bold text-[#e8c9a0] font-mono leading-none select-none">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex items-center gap-2 text-xs text-[#a07850]">
                <span>{post.date}</span>
                <span className="w-1 h-1 rounded-full bg-[#d4b896]" />
                <span>{post.readTime}</span>
              </div>
              <h3 className="font-bold text-[#2c1a0e] text-sm leading-snug">{post.title}</h3>
              <p className="text-sm text-[#6b4c35]/70 leading-relaxed flex-1">{post.excerpt}</p>
              <div className="flex flex-wrap gap-1.5">
                {post.tags.map((t) => <span key={t} className="tag">{t}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
