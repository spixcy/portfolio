import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { Project } from '../../types/portfolio';
import { OptimizedImage } from '../common/OptimizedImage';
import { TheAutisCaseStudy } from './TheAutisCaseStudy';
import { BoneVistaCaseStudy } from './BoneVistaCaseStudy';

interface ProjectDetailViewProps {
  project: Project;
}

export const ProjectDetailView: React.FC<ProjectDetailViewProps> = ({
  project,
}) => {
  const [isAnimoraFullscreen, setIsAnimoraFullscreen] = useState(false);
  const previewFrameRef = useRef<HTMLDivElement>(null);
  const [previewWidth, setPreviewWidth] = useState(0);

  useLayoutEffect(() => {
    const frame = previewFrameRef.current;
    if (!frame) return;

    const observer = new ResizeObserver(([entry]) => {
      setPreviewWidth(entry.contentRect.width);
    });
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isAnimoraFullscreen) return;

    const rootOverflow = document.documentElement.style.overflow;
    const bodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    return () => {
      document.documentElement.style.overflow = rootOverflow;
      document.body.style.overflow = bodyOverflow;
    };
  }, [isAnimoraFullscreen]);

  if (project.id === 'the-autis') return <TheAutisCaseStudy />;
  if (project.id === 'bonevista') return <BoneVistaCaseStudy />;

  return (
    <article className="space-y-8 select-text">
      {/* Title & Tagline */}
      <header className="space-y-3">
        <div className="font-mono text-xs sm:text-sm text-[#ff8a1f]/75 uppercase tracking-[0.2em] font-bold">
          {project.categoryLabel.toUpperCase()} • PROJECT {project.number}
        </div>
        <h1 className="text-4xl sm:text-6xl font-bold text-[#ff8a1f] tracking-tight uppercase">
          {project.title}
        </h1>
        <p className="text-lg sm:text-xl text-[#f5ece0] leading-relaxed">
          {project.tagline}
        </p>
      </header>

      {/* Hero Artwork / Screenshot */}
      <div className={`w-full ${project.id === 'animora' ? 'aspect-[3/2]' : 'aspect-video'} rounded-lg overflow-hidden border border-[#ff8a1f]/40 bg-black/75 shadow-2xl p-2`}>
        <OptimizedImage
          src={project.heroImage || project.thumbnail}
          alt={project.title}
          aspectRatio={project.id === 'animora' ? '3/2' : '16/9'}
          fit="contain"
          priority={true}
        />
      </div>

      {/* Action Links */}
      {project.details.links && project.details.links.length > 0 && (
        <div className="flex flex-wrap gap-3">
          {project.details.links.map((link, lIdx) => (
            <a
              key={lIdx}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-md font-mono text-xs sm:text-sm font-bold tracking-wider uppercase transition-all ${
                lIdx === 0
                  ? 'bg-[#ff8a1f] hover:bg-[#ffa03a] text-[#120b06] shadow-[0_0_18px_rgba(255,138,31,0.35)]'
                  : 'border border-[#ff8a1f]/45 bg-[#1a1008]/80 hover:bg-[#ff8a1f]/15 text-[#ffbe6b]'
              }`}
            >
              <span>{link.label}</span>
              <span>↗</span>
            </a>
          ))}
        </div>
      )}

      {project.id === 'animora' && (
        <section className="space-y-3">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
            <p className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#ff8a1f]/75">LIVE PREVIEW</p>
            <h2 className="mt-1 text-xl sm:text-2xl font-bold text-[#ff8a1f]">Explore Animora here</h2>
            </div>
            <button
              type="button"
              onClick={() => setIsAnimoraFullscreen(true)}
              className="rounded border border-[#ff8a1f]/50 px-3 py-2 font-mono text-xs font-bold tracking-wider text-[#ffbe6b] hover:bg-[#ff8a1f]/15"
            >
              OPEN FULL SCREEN ↗
            </button>
          </div>
          <div className="overflow-hidden rounded-lg border border-[#ff8a1f]/40 bg-white shadow-2xl">
            <div className="flex h-9 items-center gap-1.5 border-b border-neutral-200 bg-neutral-100 px-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff8a1f]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#e7bf79]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#79b785]" />
              <span className="ml-3 truncate font-mono text-[10px] text-neutral-500">animora-psi-neon.vercel.app</span>
            </div>
            <div
              ref={previewFrameRef}
              className={`relative overflow-hidden bg-white ${previewWidth >= 768 ? 'aspect-[1902/1080]' : 'h-[70vh] min-h-[420px]'}`}
            >
              <iframe
                src="https://animora-psi-neon.vercel.app/"
                title="Live Animora storefront in desktop preview"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                style={previewWidth >= 768 ? {
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '1926px',
                  height: '1080px',
                  transform: `scale(${previewWidth / 1902})`,
                  transformOrigin: 'top left',
                } : { width: '100%', height: '100%' }}
                className="block border-0 bg-white"
              />
            </div>
          </div>
          {isAnimoraFullscreen && (
            <div className="fixed inset-0 z-[80] overflow-hidden bg-[#120b06]" role="dialog" aria-modal="true" aria-label="Animora desktop preview">
              <button
                type="button"
                autoFocus
                onClick={() => setIsAnimoraFullscreen(false)}
                className="absolute bottom-4 right-4 z-10 rounded border border-white/40 bg-black/85 px-4 py-2 font-mono text-xs font-bold tracking-wider text-white shadow-lg hover:bg-black"
              >
                EXIT FULL SCREEN ✕
              </button>
              <iframe
                src="https://animora-psi-neon.vercel.app/"
                title="Animora full screen desktop storefront"
                referrerPolicy="strict-origin-when-cross-origin"
                style={{ width: 'calc(100vw + 20px)', height: 'calc(100dvh + 20px)' }}
                className="block h-[100dvh] w-screen border-0 bg-white"
              />
            </div>
          )}
        </section>
      )}

      {/* Overview */}
      <section className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-[#ff8a1f] tracking-tight">
          Overview
        </h2>
        <p className="text-base sm:text-[17px] text-[#e8ddd0] leading-[1.75]">
          {project.details.overview}
        </p>
      </section>

      {/* Problem & Solution if present */}
      {(project.details.problem || project.details.solution) && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {project.details.problem && (
            <div className="border border-[#ff8a1f]/25 rounded-md p-5 bg-[#1a1008]/70 space-y-2">
              <h3 className="font-mono text-xs sm:text-sm font-bold text-[#ff8a1f] tracking-wider uppercase">
                ● Motivation & Problem
              </h3>
              <p className="text-sm sm:text-base text-[#e8ddd0] leading-relaxed">
                {project.details.problem}
              </p>
            </div>
          )}
          {project.details.solution && (
            <div className="border border-[#ff8a1f]/25 rounded-md p-5 bg-[#1a1008]/70 space-y-2">
              <h3 className="font-mono text-xs sm:text-sm font-bold text-[#ff8a1f] tracking-wider uppercase">
                ● Architectural Solution
              </h3>
              <p className="text-sm sm:text-base text-[#e8ddd0] leading-relaxed">
                {project.details.solution}
              </p>
            </div>
          )}
        </section>
      )}

      {/* Key Features */}
      {project.details.features.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xl sm:text-2xl font-bold text-[#ff8a1f] tracking-tight">
            Capabilities & highlights
          </h2>
          <ul className="space-y-2.5 text-base text-[#e8ddd0]">
            {project.details.features.map((feature, fIdx) => (
              <li key={fIdx} className="flex items-start gap-3">
                <span className="text-[#ff8a1f] mt-1 font-mono text-sm">►</span>
                <span className="leading-relaxed">{feature}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Tech Stack Pills */}
      <section className="space-y-3 pt-2 border-t border-[#ff8a1f]/20">
        <h3 className="font-mono text-xs font-bold text-[#ff8a1f]/80 tracking-widest uppercase">
          Technology stack
        </h3>
        <div className="flex flex-wrap gap-2">
          {project.details.techStack.map((tech, tIdx) => (
            <span
              key={tIdx}
              className="font-mono text-xs sm:text-sm px-3.5 py-1 border border-[#ff8a1f]/40 bg-[#ff8a1f]/10 text-[#ffbe6b] font-medium rounded"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>
    </article>
  );
};
