import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import WireframeBox from '../components/WireframeBox';
import { portfolioData } from '../data/portfolioData';

export default function Projects() {
  const { projects } = portfolioData;

  return (
    <section
      id="projects"
      className="mx-auto max-w-7xl border-t border-neutral-900 px-5 py-20 sm:px-8"
    >
      <WireframeBox
        onScroll
        plain
        delay={0.05}
        label="SEC_02 // PROJECTS"
        className="mb-10 inline-block pr-6"
      >
        <h2 className="text-3xl font-bold tracking-tight text-[#E61919] sm:text-4xl">
          Projects
        </h2>
      </WireframeBox>

      {/* Clean 2x2 Ordered Grid (01 Best -> 04 Utility) */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((proj, idx) => (
          <WireframeBox
            key={proj.title}
            onScroll
            delay={0.1 + idx * 0.12}
            label={`PROJ_${proj.rank}`}
            className="flex flex-col justify-between p-6 transition-colors hover:border-[#E61919]/60"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[#E61919]">
                  {proj.category}
                </span>
                <a
                  href={proj.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${proj.title} on GitHub`}
                  className="text-neutral-500 transition-colors hover:text-white"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <h3 className="mt-3 text-xl font-bold text-white">{proj.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-neutral-400 sm:text-sm">
                {proj.description}
              </p>

              <ul className="mt-5 space-y-2 border-t border-neutral-800/80 pt-4">
                {proj.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-xs text-neutral-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E61919]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5 pt-4">
              {proj.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-tech border border-neutral-800 bg-[#161616] px-2 py-0.5 text-[10px] text-neutral-400"
                >
                  {tech}
                </span>
              ))}
            </div>
          </WireframeBox>
        ))}
      </div>
    </section>
  );
}