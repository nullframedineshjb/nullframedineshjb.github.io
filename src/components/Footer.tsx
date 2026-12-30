import { Mail, Phone } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { smoothScrollToId } from '../utils/smoothScroll';

export function Footer() {
  const year = new Date().getFullYear();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    if (pathname !== '/') {
      navigate(`/#${id}`);
      return;
    }
    smoothScrollToId(id);
  };

  return (
    <footer className="site-footer">
      <div className="container footer-row">
        <div className="footer-left">
          <a href="#home" onClick={(e) => handleNavClick(e, 'home')} className="header-brand">
            <span className="header-brand-star" aria-hidden="true">✦</span>
            <span>{PROFILE.fullName}</span>
          </a>
          <span className="footer-copy">
            &copy; {year} {PROFILE.fullName}.
          </span>
        </div>

        <nav className="footer-nav" aria-label="Footer Navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="footer-socials">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <GithubIcon size={18} />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <LinkedinIcon size={18} />
          </a>
          <a href={`mailto:${PROFILE.primaryEmail}`} aria-label="Email">
            <Mail size={18} aria-hidden="true" />
          </a>
          <a href={PROFILE.phoneHref} aria-label={`Phone ${PROFILE.phoneDisplay}`}>
            <Phone size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
