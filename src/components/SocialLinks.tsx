import { Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

export function SocialLinks() {
  return (
    <div className="home-social-row" aria-label="Social and Contact Links">
      <a
        href={PROFILE.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub Profile"
        className="social-square-btn"
      >
        <GithubIcon size={22} />
      </a>
      <a
        href={PROFILE.linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn Profile"
        className="social-square-btn"
      >
        <LinkedinIcon size={22} />
      </a>
      <a
        href={`mailto:${PROFILE.primaryEmail}`}
        aria-label="Send Email"
        className="social-square-btn"
      >
        <Mail size={22} aria-hidden="true" />
      </a>
      <a
        href={PROFILE.phoneHref}
        aria-label={`Call ${PROFILE.phoneDisplay}`}
        className="social-square-btn"
      >
        <Phone size={21} aria-hidden="true" />
      </a>
    </div>
  );
}
