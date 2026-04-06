import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowIcon } from './Icons';
import supergradLogo from '../assets/supergrad-logo.svg';
import { NAV_MENUS } from '../constants/navigation';
import './Header.css';

const Header = () => {
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <div className="announcement-strip">
        Meet Mio AI, an industry-ready, high-performance agentic AI.
        <Link to="/mio" className="announcement-action">
          Learn More <ArrowIcon color="#0b4cd7" />
        </Link>
      </div>

      <header className="home-nav">
        <div className="nav-brand" aria-label="Supergrad home">
          <Link to="/">
            <img src={supergradLogo} alt="Supergrad logo" className="nav-logo" />
          </Link>
        </div>

        <nav className="nav-links" onMouseLeave={() => setActiveMenu(null)}>
          {NAV_MENUS.map((menu) => (
            <div
              className="nav-dropdown"
              key={menu.label}
              onMouseEnter={() => setActiveMenu(menu.label)}
            >
              <button
                className={`link-btn nav-trigger ${activeMenu === menu.label ? 'active' : ''}`}
                onClick={() => setActiveMenu((current) => (current === menu.label ? null : menu.label))}
              >
                {menu.label}
                <span className="nav-caret">▼</span>
              </button>

              {activeMenu === menu.label && (
                <div className="mega-panel">
                  {menu.groups.map((group) => (
                    <div className="mega-col" key={group.title}>
                      <h4>{group.title}</h4>
                      <ul>
                        {group.items.map((item, idx) => (
                          <li key={idx}>
                            {typeof item === 'string' ? (
                              <button type="button">{item}</button>
                            ) : (
                              item
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="nav-cta">
          <Link to="/login" className="btn-outline">
            Login
          </Link>
          <Link to="/DemoForm" className="btn-primary">
            Schedule a Demo
          </Link>
          <button className="mobile-toggle" onClick={() => setMobileOpen((open) => !open)}>
            {mobileOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>

      {mobileOpen && (
        <aside className="mobile-panel">
          {NAV_MENUS.map((menu) => (
            <details key={menu.label}>
              <summary>{menu.label}</summary>
              {menu.groups.map((group) => (
                <div className="mobile-group" key={group.title}>
                  <strong>{group.title}</strong>
                  {group.items.map((item, idx) => (
                    typeof item === 'string' ? (
                      <button key={idx} type="button">
                        {item}
                      </button>
                    ) : (
                      React.cloneElement(item, { key: idx })
                    )
                  ))}
                </div>
              ))}
            </details>
          ))}
        </aside>
      )}
    </>
  );
};

export default Header;
