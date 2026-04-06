import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import '../App.css';
import './Home.css';

import supergradLogo from '../assets/supergrad-logo.svg';

const NAV_MENUS = [
  {
    label: 'Product',
    groups: [
      {
        title: 'Platform',
        items: ['Enrollment Cloud', 'Education CRM', 'Application Platform', 'Post Application Automation', 'Modern Engagement Tools']
      },
      {
        title: 'Add-ons',
        items: ['Fee Payments, Simplified', 'Mobile App', 'Extensions', 'Calendar Pro']
      }
    ]
  },
  {
    label: 'Solutions',
    groups: [
      {
        title: 'For Industries',
        items: ['EdTech', 'Coaching & Training Institutes', 'K-12 Schools', 'Preschools & Playschools', 'Online Degree Programmes', 'Higher Education', 'Study Abroad Consultants']
      },
      {
        title: 'For Departments',
        items: ['Admissions Teams', 'Sales Teams', 'Marketing Teams', 'Finance Teams', 'IT Teams']
      },
      {
        title: 'For Process',
        items: ['Admission Management Software', 'Virtual Post Application Platform', 'Admissions On The Go', 'Student Verification', '360deg Communication']
      }
    ]
  },
  {
    label: 'Community',
    groups: [
      {
        title: 'Community Programs',
        items: ['Academy by Supergrad', 'Illuminate by Supergrad', 'Insights by Supergrad', 'Founders Table', 'The Education Circuit', 'Supergrad AI Labs', 'Enrollymics by Supergrad', 'Evolve by Supergrad']
      }
    ]
  },
  {
    label: 'Resources',
    groups: [
      {
        title: 'Resources',
        items: ['Developer Portal', 'Support Center', 'Security & Compliance', 'Videos', 'Quick Reads', 'Blog']
      }
    ]
  },
  {
    label: 'Company',
    groups: [
      {
        title: 'Company',
        items: ['About Us', 'Our Partners', 'Success Stories', 'Contact Us', 'Career', 'Media Kit']
      }
    ]
  }
];

export default function Home() {
  const [activeMenu, setActiveMenu] = useState(null);
   [navigate=useNavigate]

  return (
    <div className="home-root">
      <header className="home-nav">
        <div className="nav-left">
          <img src={supergradLogo} alt="Supergrad logo" className="nav-logo" />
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
                onClick={() => setActiveMenu((prev) => (prev === menu.label ? null : menu.label))}
              >
                {menu.label}
                <span className="nav-caret">▾</span>
              </button>
              {activeMenu === menu.label && (
                <div className="mega-panel">
                  {menu.groups.map((group) => (
                    <div className="mega-col" key={group.title}>
                      <h4>{group.title}</h4>
                      <ul>
                        {group.items.map((item) => (
                          <li key={item}>
                            <a href="/">{item}</a>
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
          <button onClick={()=>navigate('/login')} className="btn-outline">Login</button>
          <button className="btn-primary"><Link to="/DemoForm"></Link>Schedule a Demo</button>
        </div>
      </header>

      <main className="hero">
        <div className="hero-inner">
          <h1 className="hero-title">Attract, Engage, and Enroll Students with a Unified AI-powered Platform</h1>
          <p className="hero-sub">Supergrad unifies enquiry-to-enrollment journey, helping institutions grow enrollments, optimize marketing spends, and deliver seamless student experiences. Trusted globally, purpose built for scale and control.</p>

          <div className="hero-actions">
            <button className="btn-secondary">Schedule a demo</button>
            <button className="btn-success">Get a Callback</button>
          </div>
        </div>

        <div className="hero-chat">
          <div className="chat-bubble">Is growing enrollments your priority?</div>
        </div>
      </main>
    </div>
  );
}

