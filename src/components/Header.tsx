import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FileText, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';
import { ActionButton } from './ActionButton';
import { Navigation } from './Navigation';
import { smoothScrollToTop } from '../utils/smoothScroll';

interface HeaderProps {
  onOpenResume: () => void;
}

export function Header({ onOpenResume }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      if (pathname !== '/') {
        if (pathname.startsWith('/projects')) setActiveSection('projects');
        return;
      }

      const marker = window.scrollY + 180;
      let current = NAV_ITEMS[0].id;
      for (const item of NAV_ITEMS) {
        const section = document.getElementById(item.id);
        if (section && section.offsetTop <= marker) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setMenuOpen(false));
    return () => window.cancelAnimationFrame(id);
  }, [pathname]);

  const handleBrandClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setMenuOpen(false);
    if (pathname !== '/') {
      navigate('/#home');
      return;
    }
    smoothScrollToTop();
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="navbar-inner">
          <a
            href="#home"
            onClick={handleBrandClick}
            className="header-brand"
            aria-label={`${PROFILE.fullName} Home`}
          >
            <span className="header-brand-star" aria-hidden="true">✦</span>
            <span>{PROFILE.shortName}</span>
          </a>

          <Navigation activeSection={activeSection} />

          <div className="header-actions">
            <ActionButton
              onClick={onOpenResume}
              variant="ghost"
              size="sm"
              className="header-resume-btn"
            >
              <FileText size={14} aria-hidden="true" />
              <span>Resume</span>
            </ActionButton>

            <button
              type="button"
              className="mobile-toggle-btn"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div id="mobile-menu-drawer" className="mobile-nav-drawer" role="dialog" aria-label="Mobile menu">
          <Navigation activeSection={activeSection} mobile onNavigate={() => setMenuOpen(false)} />

          <ActionButton
            onClick={() => {
              setMenuOpen(false);
              onOpenResume();
            }}
            variant="primary"
          >
            <FileText size={16} aria-hidden="true" />
            <span>View Resume</span>
          </ActionButton>
        </div>
      )}
    </>
  );
}
