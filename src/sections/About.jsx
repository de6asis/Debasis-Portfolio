import { Cpu, Layers, Sparkles } from 'lucide-react';
import WireframeBox from '../components/WireframeBox';
import { portfolioData } from '../data/portfolioData';

const principleIcons = [Cpu, Layers, Sparkles];

export default function About() {
  const { about } = portfolioData;

  return (
    <section
      id="about"
      className="mx-auto max-w-7xl border-t border-neutral-900 px-5 py-20 sm:px-8"
    >
      <WireframeBox onScroll plain delay={0.05} label="SEC_01 // HEADING" className="mb-10 inline-block pr-6">
        <h2 className="text-3xl font-bold tracking-tight text-[#E61919] sm:text-4xl">
          About
        </h2>
      </WireframeBox>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="flex flex-col justify-between lg:col-span-6">
          <WireframeBox onScroll plain delay={0.15} label="BIO_NARRATIVE">
            <div className="space-y-4 text-sm leading-relaxed text-neutral-300 sm:text-base">
              {about.paragraphs.map((text, i) => (
                <p key={i}>{text}</p>
              ))}
            </div>
          </WireframeBox>

          <WireframeBox onScroll plain delay={0.3} label="CORE_AXIOM" className="mt-8">
            <blockquote className="border-l-2 border-[#E61919] bg-[#111111]/80 p-5 text-sm italic leading-relaxed text-neutral-200">
              &ldquo;{about.quote}&rdquo;
            </blockquote>
          </WireframeBox>
        </div>

        <div className="space-y-4 lg:col-span-6">
          {about.principles.map((item, idx) => {
            const Icon = principleIcons[idx % principleIcons.length];
            return (
              <WireframeBox
                key={item.title}
                onScroll
                delay={0.15 + idx * 0.15}
                label={`PRINCIPLE_0${idx + 1}`}
                className="p-5 transition-colors hover:border-[#E61919]/60"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#E61919]/40 bg-[#E61919]/10 text-[#E61919]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-neutral-400 sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </div>
              </WireframeBox>
            );
          })}
        </div>
      </div>
    </section>
  );
}