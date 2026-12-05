import React from 'react';
import { BookOpen, CodeXml, Database } from 'lucide-react';
import { SiAndroidstudio, SiApachemaven, SiCplusplus, SiDart, SiDocker, SiFlutter, SiGithub, SiHibernate, SiHtml5, SiIntellijidea, SiJavascript, SiLinux, SiOpenjdk, SiPostgresql, SiPython, SiSpringboot, SiSpringsecurity, SiSupabase, SiTauri, SiVscodium } from '@icons-pack/react-simple-icons';
import type { PortfolioData } from '../../types/portfolio';

const skillIcons: Record<string, React.ComponentType<{ size?: number; color?: string; className?: string }>> = {
  Java: SiOpenjdk, Python: SiPython, 'C/C++': SiCplusplus, JavaScript: SiJavascript, Dart: SiDart, SQL: Database, 'HTML/CSS': SiHtml5,
  'Git/GitHub': SiGithub, Docker: SiDocker, 'IntelliJ IDEA': SiIntellijidea, 'VS Code': SiVscodium, 'Android Studio': SiAndroidstudio,
  Maven: SiApachemaven, Linux: SiLinux, 'Spring Boot': SiSpringboot, 'Spring Security': SiSpringsecurity, 'Hibernate/JPA': SiHibernate,
  Flutter: SiFlutter, Tauri: SiTauri, PostgreSQL: SiPostgresql, Supabase: SiSupabase,
};

interface AboutViewProps {
  aboutData: PortfolioData['about'];
  identity: PortfolioData['identity'];
}

export const AboutView: React.FC<AboutViewProps> = ({ aboutData, identity }) => (
  <article className="about-page select-text">
    <header className="about-hero">
      <div>
        <p className="about-kicker">PORTFOLIO / PROFILE — KIIT UNIVERSITY · 2026</p>
        <h1>{aboutData.heading}<span>.</span></h1>
        <p className="about-location">{identity.location}</p>
      </div>
      <p className="about-intro">{aboutData.bioIntro}</p>
      <div className="about-actions">
        <a className="about-resume" href="/Swatha_Resume.pdf" target="_blank" rel="noreferrer">View resume <span>↗</span></a>
      </div>
    </header>

    <section className="about-highlights" aria-label="Profile highlights">
      {aboutData.highlights.map((highlight) => (
        <div className="about-highlight" key={highlight.label}>
          <span>{highlight.label}</span>
          <strong>{highlight.value}</strong>
        </div>
      ))}
    </section>

    <section className="about-section about-story">
      <p className="about-section-label">01 / ABOUT ME</p>
      <h2>A little about me</h2>
      <div className="about-copy">
        {aboutData.bioParagraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      </div>
    </section>

    <section className="about-section">
      <p className="about-section-label">02 / EDUCATION &amp; SKILLS</p>
      <h2>Coursework &amp; technical skills</h2>
      <div className="about-details-grid">
        <div className="about-skill-group">
          <h3><BookOpen size={17} strokeWidth={1.8} aria-hidden="true" />Relevant coursework</h3>
          <div className="about-tags">
            {aboutData.coursework.map((item) => <span key={item}>{item}</span>)}
          </div>
        </div>
        <div className="about-skill-group">
          <h3><CodeXml size={17} strokeWidth={1.8} aria-hidden="true" />Technical skills</h3>
          <div className="about-skills-list">
            {aboutData.skills.map((group) => (
              <div className="about-skill-row" key={group.category}>
                <strong>{group.category}</strong>
                <div className="about-tags">
                  {group.items.map((item) => {
                    const Icon = skillIcons[item];
                    return (
                      <span className="about-skill-chip" key={item}>
                        {Icon && <Icon size={20} aria-hidden="true" />}
                        <span>{item}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  </article>
);
