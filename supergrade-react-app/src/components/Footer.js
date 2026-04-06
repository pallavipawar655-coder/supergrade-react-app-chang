import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Send, MessageCircle } from 'lucide-react';
import { FOOTER_SECTIONS, SOCIAL_LINKS, LEGAL_LINKS } from '../constants/footer';
import './Footer.css';

// Import images
import supergrad from '../img/Supergrad-Logo.jpg';
import linkedin from '../img/linkedin.png';
import twitter from '../img/Twitter-Log-Black.png';
import facebook from '../img/facebook.png';
import insta from '../img/insta.png';
import youtube from '../img/youtube.png';
import googleplay from '../img/Googleplay.png';
import ios from '../img/ios.png';
import nopaperforms from '../img/NoPaperForms-Logo.png';
import meritto from '../img/meritto.png';
import collexo from '../img/collexo-logo.png';
import uniapply from '../img/uniapply-black.png';

const Footer = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [message, setMessage] = useState('');

  const toggleChat = () => setIsChatOpen(!isChatOpen);

  const getSocialIcon = (iconName) => {
    switch (iconName) {
      case 'linkedin': return linkedin;
      case 'twitter': return twitter;
      case 'facebook': return facebook;
      case 'insta': return insta;
      case 'youtube': return youtube;
      default: return null;
    }
  };

  return (
    <>
      <footer className="crm-footer-section">
        <div className="crm-footer-main">
          <div className="crm-footer-brand-col">
            <img src={supergrad} alt="super-grad logo" className="crm-footer-brand-logo" />
            <a href="tel:+917303393210" className="crm-footer-contact-link">+91-7303393210</a>
            <a href="mailto:connect@meritto.com" className="crm-footer-contact-link">connect@meritto.com</a>

            <div className="crm-footer-socials">
              {SOCIAL_LINKS.map((social) => (
                <a key={social.platform} href={social.url} aria-label={social.platform} target="_blank" rel="noopener noreferrer">
                  <img src={getSocialIcon(social.icon)} alt={social.platform} className="crm-footer-social-icon" />
                </a>
              ))}
            </div>

            <div className="crm-footer-app-badges">
              <a href="https://play.google.com/" aria-label="playstore" target="_blank" rel="noopener noreferrer">
                <img src={googleplay} alt="Google Play" />
              </a>
              <a href="https://www.apple.com/in/app-store/" aria-label="appstore" target="_blank" rel="noopener noreferrer">
                <img src={ios} alt="App Store" />
              </a>
            </div>
          </div>

          <div className="crm-footer-links-grid">
            {FOOTER_SECTIONS.map((group) => (
              <div className="crm-footer-link-col" key={group.title}>
                <h4>{group.title} &rarr;</h4>
                <ul>
                  {group.links.map((link) => {
                    const label = typeof link === 'string' ? link : link.label;
                    const url = typeof link === 'string' ? '/' : link.url;
                    return (
                      <li key={label}>
                        <Link to={url}>{label}</Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="crm-footer-middle">
          <div className="crm-footer-middle-left">
            <img src={nopaperforms} alt="Nopaperforms logo" className="crm-footer-middle-logo" />
            <p>All Rights Reserved © 2026 NoPaperForms Solutions Limited</p>
          </div>
          <div className="crm-footer-middle-right">
            <span>Our Businesses</span>
            <div className="crm-footer-business-logos">
              <img src={meritto} alt="meritto" />
              <img src={collexo} alt="collexo" />
              <img src={uniapply} alt="uniapply" />
            </div>
          </div>
        </div>

        <div className="crm-footer-bottom">
          {LEGAL_LINKS.map((link, index) => (
            <React.Fragment key={link.title}>
              <Link to={link.url}>{link.title}</Link>
              {index < LEGAL_LINKS.length - 1 && <span>|</span>}
            </React.Fragment>
          ))}
        </div>
      </footer>

      {/* Floating Chat Widget */}
      <div className={`crm-chat-widget ${isChatOpen ? 'is-open' : ''}`}>
        {isChatOpen && (
          <div className="crm-chat-window">
            <div className="crm-chat-header">
              <div className="crm-chat-header-info">
                <div className="crm-chat-avatar">AI</div>
                <div>
                  <h4>Mio AI</h4>
                  <p>Always online</p>
                </div>
              </div>
              <button className="crm-chat-close" onClick={toggleChat} aria-label="Close chat">
                <X size={20} />
              </button>
            </div>
            <div className="crm-chat-messages">
              <div className="crm-chat-message bot">
                <p>Hi there! 👋 How can I help you today?</p>
              </div>
            </div>
            <form className="crm-chat-input-area" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="text" 
                placeholder="Type a message..." 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <button type="submit" className="crm-chat-send-btn">
                <Send size={18} />
              </button>
            </form>
          </div>
        )}
        <button className="crm-chat-toggle-btn" onClick={toggleChat}>
          {isChatOpen ? <X size={24} /> : <MessageCircle size={24} />}
        </button>
      </div>
    </>
  );
};

export default Footer;
