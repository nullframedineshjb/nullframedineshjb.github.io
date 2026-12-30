import { useLocation, useNavigate } from 'react-router-dom';
import { NAV_ITEMS } from '../data/portfolio';
import { smoothScrollToId } from '../utils/smoothScroll';

interface NavigationProps {
  activeSection: string;
  mobile?: boolean;
  onNavigate?: () => void;
}

export function Navigation({ activeSection, mobile = false, onNavigate }: NavigationProps) {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    onNavigate?.();

    if (pathname !== '/') {
      navigate(`/#${id}`);
      return;
    }

    smoothScrollToId(id);
  };

  if (mobile) {
    return (
      <nav className="mobile-nav-list" aria-label="Mobile Navigation">
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleClick(e, item.id)}
              className={`mobile-nav-link ${isActive ? 'mobile-nav-link--active' : ''}`}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                {isActive && <span className="nav-active-dot" aria-hidden="true" />}
                <span>{item.label}</span>
              </span>
              <span aria-hidden="true">→</span>
            </a>
          );
        })}
      </nav>
    );
  }

  return (
    <nav className="nav-desktop" aria-label="Primary Navigation">
      {NAV_ITEMS.map((item) => {
        const isActive = activeSection === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => handleClick(e, item.id)}
            className={`nav-item-link ${isActive ? 'nav-item-link--active' : ''}`}
          >
            {isActive && <span className="nav-active-dot" aria-hidden="true" />}
            <span>{item.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
