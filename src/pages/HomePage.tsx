import { useState } from 'react';
import { ArrowRight, Award, Check, Copy, ExternalLink, FileText, Mail, MapPin, Phone } from 'lucide-react';
import { ActionButton } from '../components/ActionButton';
import { AnimatedSection } from '../components/AnimatedSection';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';
import { CertificateCard } from '../components/CertificateCard';
import { ExperienceTimeline } from '../components/ExperienceTimeline';
import { LetterGlitch } from '../components/LetterGlitch';
import { PageTransition } from '../components/PageTransition';
import { ProjectCard } from '../components/ProjectCard';
import { SocialLinks } from '../components/SocialLinks';
import { TechLogoWall } from '../components/TechLogoWall';
import { WhatIDoAccordion } from '../components/WhatIDoAccordion';
import {
  CERTIFICATES,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolio';

interface HomePageProps {
  onOpenResume: () => void;
}

export function HomePage({ onOpenResume }: HomePageProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.primaryEmail);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <PageTransition title={`${PROFILE.fullName} | Software & Data Developer`}>
      <div className="container">
        {/* ==================== HOME / HERO ==================== */}
        <section id="home" className="home-hero">
          <AnimatedSection direction="up">
            <p className="home-greeting">{PROFILE.greeting}</p>
          </AnimatedSection>

          <div className="home-hero-grid">
            <AnimatedSection direction="left" delayMs={60}>
              <h1 className="home-hero-title">
                {PROFILE.heroTitleLine1}
                <br />
                {PROFILE.heroTitleLine2}
              </h1>
            </AnimatedSection>

            <AnimatedSection direction="right" delayMs={110}>
              <p className="home-hero-desc">
                {PROFILE.heroDescriptionPrefix}
                <span className="shiny-purple">{PROFILE.heroDescriptionHighlight}</span>
                {PROFILE.heroDescriptionSuffix}
              </p>
            </AnimatedSection>
          </div>

          <AnimatedSection direction="up" delayMs={150}>
            <SocialLinks />

            <div className="home-cta-row">
              <ActionButton href="#projects" variant="primary">
                <span>View Projects</span>
                <ArrowRight size={16} className="btn-arrow" aria-hidden="true" />
              </ActionButton>
              <ActionButton onClick={onOpenResume} variant="accent">
                <FileText size={16} aria-hidden="true" />
                <span>View Resume</span>
              </ActionButton>
              <ActionButton href="#contact" variant="ghost">
                <span>Contact Me</span>
                <ArrowRight size={15} className="btn-arrow" aria-hidden="true" />
              </ActionButton>
            </div>
          </AnimatedSection>
        </section>

        {/* Technology Marquee Strip */}
        <AnimatedSection direction="aware">
          <TechLogoWall />
        </AnimatedSection>

        {/* What I Do Accordion + Borderless Code Animation (dark-minimal layout) */}
        <section className="whatido-grid">
          <AnimatedSection direction="left" delayMs={80}>
            <WhatIDoAccordion />
          </AnimatedSection>

          <AnimatedSection direction="right" delayMs={160}>
            <LetterGlitch glitchSpeed={75} />
          </AnimatedSection>
        </section>

        {/* ==================== ABOUT, EDUCATION & SKILLS ==================== */}
        <section id="about" className="single-section">
          <AnimatedSection direction="up">
            <header className="page-header" style={{ marginBottom: 24 }}>
              <span className="page-eyebrow">About Me</span>
              <h2 className="page-title" style={{ fontSize: 'clamp(1.85rem, 3.5vw, 2.55rem)' }}>
                Engineering systems with <span className="shiny-purple">clarity &amp; depth</span>
              </h2>
            </header>
          </AnimatedSection>

          <AnimatedSection direction="up" delayMs={120}>
            <div className="about-bio" style={{ maxWidth: 780, marginBottom: 48 }}>
              {PROFILE.aboutParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}

              <div style={{ paddingTop: 6 }}>
                <p className="page-eyebrow" style={{ marginBottom: 10 }}>
                  Career Interests
                </p>
                <div className="tag-list">
                  {PROFILE.careerInterests.map((interest) => (
                    <span key={interest} className="tag tag--purple">
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="aware">
            <div style={{ marginBottom: 48 }}>
              <h3 className="section-bar-title" style={{ marginBottom: 18 }}>
                Education
              </h3>
              {EDUCATION.map((edu) => (
                <article key={edu.id} className="detail-card">
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      gap: 12,
                      alignItems: 'flex-start',
                    }}
                  >
                    <div>
                      <h4 style={{ fontSize: '1.22rem', fontWeight: 700 }}>{edu.degree}</h4>
                      <p style={{ color: 'var(--accent-purple)', fontWeight: 600, marginTop: 2 }}>
                        {edu.specialization}
                      </p>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: 3 }}>
                        {edu.institution} · {edu.location}
                      </p>
                    </div>
                    <div className="tag-list">
                      <span className="tag">{edu.duration}</span>
                      <span className="tag tag--purple">{edu.currentStanding}</span>
                      <span className="tag">CGPA: {edu.cgpa}</span>
                    </div>
                  </div>

                  <ul className="detail-bullet-list">
                    {edu.highlights.map((hl) => (
                      <li key={hl} className="detail-bullet-item">
                        {hl}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection direction="aware">
            <div>
              <h3 className="section-bar-title" style={{ marginBottom: 18 }}>
                Technical Skills
              </h3>
              <div className="skills-cat-grid">
                {SKILL_CATEGORIES.map((cat, idx) => (
                  <article
                    key={cat.id}
                    className={`skills-cat-card ${
                      idx === SKILL_CATEGORIES.length - 1 ? 'skills-cat-card--wide' : ''
                    }`}
                  >
                    <div>
                      <h4 style={{ fontSize: '1.08rem', fontWeight: 700 }}>{cat.title}</h4>
                      <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: 3 }}>
                        {cat.subtitle}
                      </p>
                    </div>
                    <div className="tag-list">
                      {cat.skills.map((skill) => (
                        <span key={skill} className="tag">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </section>

        {/* ==================== PROJECTS ==================== */}
        <section id="projects" className="single-section">
          <AnimatedSection direction="up">
            <header className="page-header">
              <span className="page-eyebrow">Projects</span>
              <h2 className="page-title">
                Engineering &amp; Research <span className="shiny-purple">Work</span>
              </h2>
              <p className="page-subtitle">
                Selected distributed systems, signal security, data analytics, and applied ML research
                projects. Select any project to inspect architecture notes and verified outcomes.
              </p>
            </header>
          </AnimatedSection>

          <div className="projects-grid">
            {PROJECTS.map((project, idx) => (
              <AnimatedSection key={project.slug} direction="aware" delayMs={idx * 70}>
                <ProjectCard project={project} />
              </AnimatedSection>
            ))}
          </div>
        </section>

        {/* ==================== EXPERIENCE ==================== */}
        <section id="experience" className="single-section">
          <AnimatedSection direction="up">
            <header className="page-header">
              <span className="page-eyebrow">Experience &amp; Internships</span>
              <h2 className="page-title">
                Professional &amp; Research <span className="shiny-purple">Timeline</span>
              </h2>
              <p className="page-subtitle">
                Four completed internships spanning Full Stack Development, Data Science, Academic
                Machine Learning Research, and Data Analytics.
              </p>
            </header>
          </AnimatedSection>

          <ExperienceTimeline items={EXPERIENCES} />
        </section>

        {/* ==================== CERTIFICATES ==================== */}
        <section id="certificates" className="single-section">
          <AnimatedSection direction="up">
            <header className="page-header">
              <span className="page-eyebrow">Certificates &amp; Recognition</span>
              <h2 className="page-title">
                Verified <span className="shiny-purple">Credentials</span>
              </h2>
              <p className="page-subtitle">
                Publicly approved cloud, analytics, cybersecurity, research, and competition
                certificates. Every link opens the verified certificate PDF in a new browser tab.
              </p>
            </header>
          </AnimatedSection>

          <div className="certs-grid">
            {CERTIFICATES.map((cert, idx) => (
              <AnimatedSection key={cert.id} direction="aware" delayMs={idx * 60}>
                <CertificateCard certificate={cert} />
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection direction="aware" delayMs={100}>
            <div className="detail-card" style={{ marginTop: 28 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Award size={19} color="var(--accent-purple)" aria-hidden="true" />
                <h3 className="detail-section-h">Achievements &amp; Milestones</h3>
              </div>
              <ul className="detail-bullet-list">
                {PROFILE.achievements.map((achievement) => (
                  <li key={achievement} className="detail-bullet-item">
                    {achievement}
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>
        </section>

        {/* ==================== CONTACT ==================== */}
        <section id="contact" className="single-section single-section--last">
          <AnimatedSection direction="up">
            <header className="page-header">
              <span className="page-eyebrow">Contact</span>
              <h2 className="page-title">
                Let&apos;s <span className="shiny-purple">Connect</span>
              </h2>
              <p className="page-subtitle">
                Open to Software Engineering, Backend Development, Distributed Systems, and Data
                Science opportunities. Reach out directly via email, phone, or connect through
                LinkedIn and GitHub.
              </p>
            </header>
          </AnimatedSection>

          <div className="contact-grid">
            <AnimatedSection direction="left" delayMs={60}>
              <div className="contact-panel">
                <h3 className="detail-section-h">Direct Contact</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                  Click below to email or call directly, copy my email address, or preview and
                  download my updated 2-page PDF resume.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, paddingTop: 6 }}>
                  <ActionButton
                    href={`mailto:${PROFILE.primaryEmail}?subject=${encodeURIComponent(
                      'Portfolio Inquiry — Dinesh Kumar J B',
                    )}`}
                    variant="primary"
                  >
                    <Mail size={16} aria-hidden="true" />
                    <span>Send Email</span>
                  </ActionButton>

                  <ActionButton onClick={handleCopyEmail} variant="accent">
                    {copiedEmail ? (
                      <Check size={16} aria-hidden="true" />
                    ) : (
                      <Copy size={16} aria-hidden="true" />
                    )}
                    <span>{copiedEmail ? 'Email Copied' : 'Copy Email'}</span>
                  </ActionButton>

                  <ActionButton onClick={onOpenResume} variant="ghost">
                    <FileText size={16} aria-hidden="true" />
                    <span>View Resume</span>
                  </ActionButton>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" delayMs={100}>
              <div className="contact-panel">
                <a href={`mailto:${PROFILE.primaryEmail}`} className="contact-link-row">
                  <div className="contact-row-left">
                    <Mail size={19} color="var(--accent-purple)" aria-hidden="true" />
                    <div className="contact-row-text">
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>EMAIL</div>
                      <div className="contact-row-value">{PROFILE.primaryEmail}</div>
                    </div>
                  </div>
                  <ExternalLink size={16} color="var(--text-secondary)" aria-hidden="true" />
                </a>

                <a href={PROFILE.phoneHref} className="contact-link-row">
                  <div className="contact-row-left">
                    <Phone size={19} color="var(--accent-green)" aria-hidden="true" />
                    <div className="contact-row-text">
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>PHONE</div>
                      <div className="contact-row-value">{PROFILE.phoneDisplay}</div>
                    </div>
                  </div>
                  <ExternalLink size={16} color="var(--text-secondary)" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link-row"
                >
                  <div className="contact-row-left">
                    <LinkedinIcon size={19} />
                    <div className="contact-row-text">
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>LINKEDIN</div>
                      <div className="contact-row-value">linkedin.com/in/dineshkumar-jb</div>
                    </div>
                  </div>
                  <ExternalLink size={16} color="var(--text-secondary)" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link-row"
                >
                  <div className="contact-row-left">
                    <GithubIcon size={19} />
                    <div className="contact-row-text">
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>GITHUB</div>
                      <div className="contact-row-value">github.com/Dineshkumar-jb</div>
                    </div>
                  </div>
                  <ExternalLink size={16} color="var(--text-secondary)" aria-hidden="true" />
                </a>

                <div className="contact-link-row">
                  <div className="contact-row-left">
                    <MapPin size={19} color="var(--accent-purple)" aria-hidden="true" />
                    <div className="contact-row-text">
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>LOCATION</div>
                      <div className="contact-row-value">{PROFILE.location}</div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
