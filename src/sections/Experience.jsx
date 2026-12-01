import { Award, Briefcase } from 'lucide-react';
import WireframeBox from '../components/WireframeBox';
import { portfolioData } from '../data/portfolioData';

export default function Experience() {
  const { internships, certifications } = portfolioData;

  return (
    <section
      id="experience"
      className="mx-auto max-w-7xl border-t border-neutral-900 px-5 py-20 sm:px-8"
    >
      <WireframeBox
        onScroll
        plain
        delay={0.05}
        label="SEC_03 // CREDENTIALS"
        className="mb-12 inline-block pr-6"
      >
        <h2 className="text-3xl font-bold tracking-tight text-[#E61919] sm:text-4xl">
          Internships &amp; Certifications
        </h2>
      </WireframeBox>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left Column: Internships (7 cols) */}
        <div className="space-y-5 lg:col-span-7">
          <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-neutral-400">
            <Briefcase className="h-3.5 w-3.5 text-[#E61919]" />
            <span>INTERNSHIPS</span>
          </div>

          {internships.map((item, idx) => (
            <WireframeBox
              key={item.company}
              onScroll
              delay={0.1 + idx * 0.15}
              label={`INTERN_0${idx + 1}`}
              className="p-6 transition-colors hover:border-[#E61919]/60"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#E61919]">
                  {item.company}
                </span>
                <span className="font-mono-tech border border-neutral-800 bg-[#161616] px-2.5 py-0.5 text-[10px] text-neutral-400">
                  {item.period}
                </span>
              </div>

              <h3 className="mt-2 text-xl font-bold text-white">{item.role}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                {item.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-neutral-800/80 pt-4">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-tech bg-[#181818] px-2 py-0.5 text-[10px] text-neutral-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </WireframeBox>
          ))}
        </div>

        {/* Right Column: Certifications (5 cols) */}
        <div className="space-y-4 lg:col-span-5">
          <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-neutral-400">
            <Award className="h-3.5 w-3.5 text-[#E61919]" />
            <span>CERTIFICATIONS</span>
          </div>

          {certifications.map((cert, idx) => (
            <WireframeBox
              key={cert.title}
              onScroll
              delay={0.15 + idx * 0.12}
              label={`CERT_0${idx + 1}`}
              className="p-5 transition-colors hover:border-[#E61919]/60"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#E61919]">
                  {cert.issuer}
                </span>
                <span className="font-mono-tech text-[10px] text-neutral-500">
                  {cert.year}
                </span>
              </div>

              <h3 className="mt-1.5 text-base font-bold text-white">
                {cert.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-neutral-400">
                {cert.detail}
              </p>
            </WireframeBox>
          ))}
        </div>
      </div>
    </section>
  );
}