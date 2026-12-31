import { useState, useRef, useEffect, FC } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { mobileLayout, navigation, paths } from '../config/navigation';
import useBodyScrollLock from '../hooks/useBodyScrollLock';
import PrefetchLink from './PrefetchLink';
import koreaFlag from '../assests/images/Flag_of_South_Korea.svg.webp';
import mainHeaderLogo from '../assests/images/Main_Header_logo.svg';
import './css/Header.css';

const Header: FC = () => {
  const { pathname } = useLocation();
  const [isCompanyMenuOpen, setCompanyMenuOpen] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const clearMenuTimeout = () => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const closeMenus = () => {
    clearMenuTimeout();
    setCompanyMenuOpen(false);
    setMobileMenuOpen(false);
  };

  const openCompanyMenu = () => {
    clearMenuTimeout();
    setCompanyMenuOpen(true);
  };

  const scheduleCompanyMenuClose = () => {
    clearMenuTimeout();
    timeoutRef.current = setTimeout(() => setCompanyMenuOpen(false), 200);
  };

  useBodyScrollLock(isMobileMenuOpen);

  useEffect(() => {
    setCompanyMenuOpen(false);
    setMobileMenuOpen(false);
    if (timeoutRef.current !== null) clearTimeout(timeoutRef.current);
    return () => {
      if (timeoutRef.current !== null) clearTimeout(timeoutRef.current);
    };
  }, [pathname]);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (timeoutRef.current !== null) clearTimeout(timeoutRef.current);
      setCompanyMenuOpen(false);
      setMobileMenuOpen(false);
      if (isMobileMenuOpen) toggleRef.current?.focus();
    };
    const handleResize = () => {
      if (!window.matchMedia?.(mobileLayout).matches) setMobileMenuOpen(false);
    };
    document.addEventListener('keydown', handleEscape);
    window.addEventListener('resize', handleResize);
    return () => {
      document.removeEventListener('keydown', handleEscape);
      window.removeEventListener('resize', handleResize);
    };
  }, [isMobileMenuOpen]);

  return (
    <header className="main-header">
      <div className="header-left">
        <PrefetchLink to={paths.intro} className="header-logo-link" onClick={closeMenus}>
          <img src={mainHeaderLogo} alt="Assistar Logo" className="header-logo" />
        </PrefetchLink>
      </div>
      <nav id="main-navigation" aria-label="주 메뉴" className={`header-nav ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
        <ul className="nav-list">
          {navigation.map(item => (
            <li
              key={item.path}
              className="nav-item"
              onMouseEnter={item.children ? openCompanyMenu : undefined}
              onMouseLeave={item.children ? scheduleCompanyMenuClose : undefined}
              onFocus={item.children ? openCompanyMenu : undefined}
              onBlur={item.children ? event => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  clearMenuTimeout();
                  setCompanyMenuOpen(false);
                }
              } : undefined}
            >
              <PrefetchLink
                to={item.path}
                className={`nav-link ${(item.activePrefix ? pathname.startsWith(item.activePrefix) : pathname === item.path) ? 'active' : ''}`}
                aria-current={pathname === item.path ? 'page' : undefined}
                onClick={closeMenus}
              >
                {item.label}
              </PrefetchLink>
              {item.children && (isCompanyMenuOpen || isMobileMenuOpen) && (
                <ul className="dropdown-menu">
                  {item.children.map(child => (
                    <li key={child.path}>
                      <PrefetchLink to={child.path} onClick={closeMenus}>{child.label}</PrefetchLink>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>
      <div className="header-right">
        <img src={koreaFlag} alt="Korean Flag" className="flag-icon" />
        <button
          ref={toggleRef}
          type="button"
          className="mobile-menu-toggle"
          aria-label={isMobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="main-navigation"
          onClick={() => setMobileMenuOpen(open => !open)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
    </header>
  );
};

export default Header;
