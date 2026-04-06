import React, { useState } from 'react';
import { Activity, Cog, FileCheck2, Handshake, Home, Lock, LockKeyhole, Megaphone, MessageCircle, Send, Server, Settings, ShieldCheck, User, Users, X } from 'lucide-react';
import Header from '../components/Header';
import './Security.css';
import nopaperforms from "../assets/NoPaperForms-Logo-01.png"
import meritto from "../assets/meritto.png"
import collexo from "../assets/collexo-logo.png"
import uniapply from "../assets/uniapply-black.png"
import googleplay from "../assets/google-play-1.png"
import ios from "../assets/ios.png"
import twitter from "../assets/Twitter-Log-Black.png"
import supergrad from "../assets/Supergrad-Logo.jpg"
import facebook from "../assets/facebook.png"
import linkedin from "../assets/linkedin.png"
import insta from "../assets/insta.jfif"
import youtube from "../assets/youtube.png"
import { Link } from 'react-router-dom';
import { ArrowIcon } from '../components/Icons';

const certificationBadges = [
  {
    key: 'aicpa',
    title: 'AICPA SOC',
    subtitle: 'Service Organization Control',
    className: 'security-certification-aicpa'
  },
  {
    key: 'iso27001',
    title: 'ISO 27001',
    subtitle: 'Certified',
    className: 'security-certification-iso27001'
  },
  {
    key: 'gdpr',
    title: 'GDPR',
    subtitle: 'Compliant',
    className: 'security-certification-gdpr'
  },
  {
    key: 'iso9001',
    title: 'ISO',
    subtitle: '9001:2015',
    className: 'security-certification-iso9001'
  },
  {
    key: 'dpdp',
    title: 'DPDP',
    subtitle: '',
    className: 'security-certification-dpdp'
  }
];

const sovereigntyCards = [
  {
    key: 'ownership',
    title: 'User Data Ownership',
    description:
      'At Meritto, we recognize that our users own their data. We do not sell, share, or misuse customer data. Our role is to safeguard it and ensure its confidentiality and integrity.',
    icon: User,
    colorClass: 'security-sovereignty-icon-blue'
  },
  {
    key: 'compliance',
    title: 'Global Data Compliance',
    description:
      'Recognizing the diverse nature of data privacy and compliance requirements across different legal jurisdictions, such as the U.S. and European Union (EU), we tailor our approach to meet these varied standards, ensuring global compliance and respecting data sovereignty.',
    icon: Activity,
    colorClass: 'security-sovereignty-icon-red'
  },
  {
    key: 'legal',
    title: 'Legal Framework',
    description:
      'We adhere to prevailing legislation related to data, including comprehensive data privacy laws. This ensures our practices are always aligned with the latest legal requirements.',
    icon: Settings,
    colorClass: 'security-sovereignty-icon-green'
  },
  {
    key: 'associations',
    title: 'Third-Party Associations',
    description:
      'Our collaboration with third-party organizations is managed meticulously to maintain the integrity and privacy of data. We understand, scrutinize, and evaluate each third-party service that may handle your data, through risk assessments and periodic reviews.',
    icon: Users,
    colorClass: 'security-sovereignty-icon-orange'
  },
  {
    key: 'policies',
    title: 'Policies',
    description:
      'We have established robust business rules and policies designed to protect both employees’ and users’ data privacy. These policies are regularly reviewed and updated to reflect evolving standards and threats.',
    icon: FileCheck2,
    colorClass: 'security-sovereignty-icon-blue'
  },
  {
    key: 'governance',
    title: 'Data Governance',
    description:
      'Our data governance framework includes stringent standards and practices for storing, securing, retaining, and accessing data. This ensures data integrity and minimizes risks across all data lifecycle stages.',
    icon: Server,
    colorClass: 'security-sovereignty-icon-red'
  },
  {
    key: 'practices',
    title: 'Practices',
    description:
      'We implement industry-best practices to guide our IT infrastructure, data privacy, and protection strategies. This includes regular audits, employee training, and the adoption of advanced security technologies.',
    icon: Cog,
    colorClass: 'security-sovereignty-icon-green'
  }
];

const offerCards = [
  {
    key: 'access-control',
    title: 'Access Control',
    icon: LockKeyhole,
    colorClass: 'security-offer-icon-blue',
    checkClass: 'security-offer-check-blue',
    points: [
      'Single-sign on',
      'Multi-factor authentication',
      'Role-based access controls',
      'IP based access restriction',
      'Logging, auditing and monitoring features'
    ]
  },
  {
    key: 'data-security',
    title: 'Data Security',
    icon: ShieldCheck,
    colorClass: 'security-offer-icon-green',
    checkClass: 'security-offer-check-green',
    points: ['Data masking', 'Data encryption', 'Data Isolation']
  },
  {
    key: 'operational-security',
    title: 'Operational Security',
    icon: Cog,
    colorClass: 'security-offer-icon-blue',
    checkClass: 'security-offer-check-blue',
    points: [
      'Hosted on AWS',
      'Continuous logging & monitoring',
      'Data backup and restoration',
      'Vulnerability assessment and remediation',
      'Disaster recovery',
      'Change management process'
    ]
  },
  {
    key: 'infrastructure-security',
    title: 'Infrastructure Security',
    icon: Server,
    colorClass: 'security-offer-icon-purple',
    checkClass: 'security-offer-check-purple',
    points: ['ACLs for traffic restriction', 'AWS default DDoS protection', 'Server Hardening']
  }
];

const protectionStrategyCards = [
  {
    key: 'lawfulness',
    title: 'Lawfulness, Fairness, and Transparency',
    description:
      'We process personal data for original intent, ensuring fairness and complete transparency in our data handling practices.',
    icon: ShieldCheck,
    colorClass: 'security-strategy-icon-blue'
  },
  {
    key: 'purpose',
    title: 'Purpose Limitation',
    description:
      'Data is collected solely for specified, explicit, and legitimate purposes, with a clear communication of these purposes to our users.',
    icon: Megaphone,
    colorClass: 'security-strategy-icon-red'
  },
  {
    key: 'minimization',
    title: 'Data Minimization',
    description:
      'We adhere to the principle of collecting only the minimum data necessary for our stated purposes.',
    icon: Settings,
    colorClass: 'security-strategy-icon-green'
  },
  {
    key: 'accuracy',
    title: 'Accuracy',
    description:
      'Continuous efforts are made to keep personal data accurate and up-to-date.',
    icon: Activity,
    colorClass: 'security-strategy-icon-orange'
  },
  {
    key: 'storage',
    title: 'Storage Limitation',
    description:
      'We will store any personal data we collect from our customers as long as it is necessary in order to facilitate use of the Services and for ancillary legitimate and essential business purposes.',
    icon: Server,
    colorClass: 'security-strategy-icon-blue'
  },
  {
    key: 'integrity',
    title: 'Integrity and Confidentiality',
    description:
      'We maintain robust security measures to protect data against unauthorized access, accidental loss, destruction, or damage.',
    icon: FileCheck2,
    colorClass: 'security-strategy-icon-red'
  }
];

const Security = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [message, setMessage] = useState('');

  const toggleChat = () => setIsChatOpen(!isChatOpen);

  return (
    <div className="crm-sales-page">
      <Header />

      <section className="security-promise-section">
        <div className="security-promise-container">
          <div className="security-promise-breadcrumbs">
            <Home size={14} color="#111827" />
            <span>&raquo;</span>
            <span className="security-promise-breadcrumb-text">Security</span>
          </div>

          <div className="security-promise-brand">
            <div className="security-promise-logo-shell" aria-hidden="true">
              <div className="security-promise-logo-ring">
                <ShieldCheck size={42} strokeWidth={1.9} />
              </div>
            </div>
            <h1 className="security-promise-brand-title">
              Meritto <span>Secure</span>
            </h1>
          </div>

          <h2 className="security-promise-heading">
            Our built-in promise of Privacy, Security, and Confidentiality
          </h2>

          <p className="security-promise-copy">
            Meritto Secure is our unified trust standard, combining enterprise-grade security architecture,
            globally recognized certifications, privacy-first practices, and ethical data policies into one
            visible commitment to every institution. In a world where data concerns are real and rising, we
            ensure that every interaction on Meritto is protected by design, by default, and by principle.
          </p>

          
         <Link to="/GetaCallBack" className="security-promise-badge">
              Get a Callback
            </Link>
        </div>
      </section>

      <section className="security-trust-cards-section">
        <div className="security-trust-cards-container">
          <article className="security-trust-card">
            <div className="security-trust-card-head">
              <ShieldCheck size={34} strokeWidth={2} className="security-trust-icon security-trust-icon-blue" />
              <h3>Privacy as a Priority</h3>
            </div>
            <p>
              Privacy isn&apos;t just a feature at Meritto; it&apos;s a foundational principle. We
              treat your data with the utmost respect and confidentiality, ensuring that your
              organization&apos;s and students&apos; information remains secure and private. Our
              approach to handling data is transparent and straightforward - we do not engage in
              selling data or using it for unintended purposes. Your data remains your own, and we
              are custodians, ensuring its safety, confidentiality and integrity.
            </p>
          </article>

          <article className="security-trust-card">
            <div className="security-trust-card-head">
              <Handshake size={34} strokeWidth={2} className="security-trust-icon security-trust-icon-red" />
              <h3>Building Trust through Transparency</h3>
            </div>
            <p>
              Trust is not given; it&apos;s earned. At Meritto, we earn your trust by providing
              complete visibility into how we manage and protect your data. We believe in an open
              dialogue about our security practices and are committed to upholding the highest
              standards of data integrity. Our policies are clear, our operations are transparent,
              and our dedication to safeguarding your data is unwavering.
            </p>
          </article>

          <article className="security-trust-card">
            <div className="security-trust-card-head">
              <LockKeyhole size={34} strokeWidth={2} className="security-trust-icon security-trust-icon-green" />
              <h3>A Fortress of Security</h3>
            </div>
            <p>
              Security at Meritto is not just about implementing the best practices; it&apos;s about
              setting new standards. Our secure cloud hosting is bolstered by AWS&apos;s
              multi-layered security approach, which includes everything from physical security at
              data centers to advanced cyber protection measures. We continuously evolve our
              security strategies to stay ahead of threats, ensuring that your data is protected
              with the most advanced and robust security measures available.
            </p>
          </article>
        </div>
      </section>

      <section className="security-certifications-section">
        <div className="security-certifications-container">
          <h2>Commitment to Excellence through Certification</h2>
          <p>
            At Meritto, we are dedicated to achieving and maintaining the highest standards of quality and
            security in our services and operations. This commitment is reflected in our pursuit of globally
            recognized certifications and compliance with industry standards. Our certifications are not just
            badges of honor; they represent our dedication to excellence and the trust you can place in our
            solutions.
          </p>

          <div className="security-certification-grid">
            {certificationBadges.map((badge) => (
              <article key={badge.key} className="security-certification-card">
                <div className={`security-certification-mark ${badge.className}`}>
                  <span className="security-certification-title">{badge.title}</span>
                  {badge.subtitle ? (
                    <span className="security-certification-subtitle">{badge.subtitle}</span>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="security-business-privacy-section">
        <div className="security-business-privacy-container">
          <h2>Business Model &amp; Privacy</h2>

          <div className="security-business-privacy-grid">
            <article className="security-business-privacy-card">
              <div className="security-business-privacy-head">
                <Megaphone size={34} strokeWidth={2} className="security-business-icon security-business-icon-blue" />
                <h3>Ad-Free Business Model</h3>
              </div>
              <p>
                Our business model is straightforward - we offer high-quality technology solutions at
                affordable prices. We avoid ad-based revenue models, ensuring that there&apos;s no
                conflict between monetization and user privacy.
              </p>
            </article>

            <article className="security-business-privacy-card">
              <div className="security-business-privacy-head">
                <Handshake size={34} strokeWidth={2} className="security-business-icon security-business-icon-red" />
                <h3>No Hidden Agendas</h3>
              </div>
              <p>
                We have a transparent and ethical approach to business. There are no back-end deals
                or hidden agendas that compromise user privacy. We gain revenue directly from the
                value our products provide, not through data exploitation.
              </p>
            </article>

            <article className="security-business-privacy-card">
              <div className="security-business-privacy-head">
                <ShieldCheck size={34} strokeWidth={2} className="security-business-icon security-business-icon-green" />
                <h3>Commitment to Customer Trust</h3>
              </div>
              <p>
                Our relationship with our customers is built on a foundation of trust. We avoid
                practices like double-dipping or backdoor deals that could betray this trust. Our
                goal is to be a trusted partner in your educational journey, not just a service
                provider.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="security-sovereignty-section">
        <div className="security-sovereignty-container">
          <h2>User Privacy and Data Sovereignty</h2>

          <div className="security-sovereignty-grid">
            {sovereigntyCards.map((card) => {
              const Icon = card.icon;

              return (
                <article key={card.key} className="security-sovereignty-card">
                  <div className="security-sovereignty-card-head">
                    <Icon size={34} strokeWidth={2} className={`security-sovereignty-icon ${card.colorClass}`} />
                    <h3>{card.title}</h3>
                  </div>
                  <p>{card.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="security-offer-section">
        <div className="security-offer-container">
          <h2>Here&apos;s what we offer</h2>

          <div className="security-offer-grid">
            {offerCards.map((card) => {
              const Icon = card.icon;

              return (
                <article key={card.key} className="security-offer-card">
                  <div className="security-offer-card-head">
                    <Icon size={34} strokeWidth={2} className={`security-offer-icon ${card.colorClass}`} />
                    <h3>{card.title}</h3>
                  </div>

                  <ul>
                    {card.points.map((point) => (
                      <li key={point}>
                        <span className={`security-offer-check ${card.checkClass}`} aria-hidden="true">
                          &#10003;
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="security-strategy-section">
        <div className="security-strategy-container">
          <h2>Meritto&apos;s data protection strategy</h2>
          <p>
            Meritto&apos;s data protection strategy is intricately aligned with the core principles of
            the General Data Protection Regulation (GDPR)
          </p>

          <div className="security-strategy-grid">
            {protectionStrategyCards.map((card) => {
              const Icon = card.icon;

              return (
                <article key={card.key} className="security-strategy-card">
                  <div className="security-strategy-card-head">
                    <Icon size={34} strokeWidth={2} className={`security-strategy-icon ${card.colorClass}`} />
                    <h3>{card.title}</h3>
                  </div>
                  <p>{card.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="security-foundation-section">
        <div className="security-foundation-container">
          <div className="security-foundation-card">
            <div className="security-foundation-brand">
              <span className="security-foundation-brand-mark" aria-hidden="true">
                <span className="security-foundation-dot security-foundation-dot-red"></span>
                <span className="security-foundation-dot security-foundation-dot-blue"></span>
                <span className="security-foundation-dot security-foundation-dot-yellow"></span>
              </span>
              <span className="security-foundation-brand-text">meritto</span>
            </div>

            <p>
              At Meritto, we don&apos;t just offer a platform; we provide a secure environment where your
              educational organization can thrive without the concerns of data breaches or security threats.
              Trust, privacy, and security are not just words for us; they are the pillars upon which
              Meritto is built.
            </p>
            <p className="security-foundation-highlight">
              Choose Privacy. Choose Security. Choose Meritto.
            </p>
          </div>
        </div>
      </section>

      <section className="crm-faq-section">
        <div className="crm-faq-container">
          <h2>Frequently Asked Questions</h2>
          <p>Get answers to frequently asked questions about Meritto&apos;s security and compliance controls.</p>

          <div className="crm-faq-list">
            {[
              'How is applicant data protected in the platform?',
              'Do you provide role-based permissions and access logs?',
              'Can our team request security and compliance documentation?'
            ].map((question) => (
              <button key={question} type="button" className="crm-faq-item">
                <span className="crm-faq-item-left">
                  <span className="crm-faq-check">&#10003;</span>
                  <span>{question}</span>
                </span>
                <span className="crm-faq-plus">+</span>
              </button>
            ))}
          </div>

          <div className="crm-faq-footer">
            <span>Still Have questions?</span>
            <a href="/" className="crm-faq-email-btn">
              Email Us <span>&rsaquo;</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="crm-footer-section">
        <div className="crm-footer-main">
          <div className="crm-footer-brand-col">
            <img
              src={supergrad}
              alt="super-grad logo"
              className="crm-footer-brand-logo"
              loading="lazy"
            />
            <a href="tel:+917303393210" className="crm-footer-contact-link">+91-7303393210</a>
            <a href="mailto:connect@meritto.com" className="crm-footer-contact-link">connect@meritto.com</a>

            <div className="crm-footer-socials">
              <a href="https://www.linkedin.com" aria-label="LinkedIn"><img
                src={linkedin}
                alt="Linked In"
                className="crm-footer-social-icon"
                loading="lazy"
              />
              </a>
              <a href="https://www.twitter.com" aria-label="X"><img
                src={twitter}
                alt="Twitter"
                className="crm-footer-social-icon"
                loading="lazy"
              /></a>
              <a href="https://www.facebook.com/home.php" aria-label="Facebook"><img
                src={facebook}
                alt="Facebook"
                className="crm-footer-social-icon"
                loading="lazy" />
              </a>
              <a href="https://www.instagram.com/?hl=en" aria-label="Instagram"><img
                src={insta}
                alt="Instagram"
                className="crm-footer-social-icon"
                loading="lazy" />
              </a>
              <a href="https://www.youtube.com/" aria-label="YouTube"><img
                src={youtube}
                alt="Youtube"
                className="crm-footer-social-icon"
                loading="lazy" />
              </a>
            </div>

            <div className="crm-footer-app-badges">
              <a href='https://play.google.com/' arial-label="playstore">
                <img
                  src={googleplay}
                  alt="Google Play"
                  loading="lazy"
                />
              </a>
              <a href='https://www.apple.com/in/app-store/' arial-label="appstore">
                <img
                  src={ios}
                  alt="App Store"
                  loading="lazy"
                />
              </a>
            </div>
          </div>

          <div className="crm-footer-links-grid">
            {[
              {
                title: 'Product',
                links: [
                  'Enrollment Cloud',
                  'Education CRM',
                  'Application Platform',
                  'Payment Cloud',
                  'Echo',
                  'Niaa - The Education Chatbot',
                  'Mobile App',
                  'Admission Management Software'
                ]
              },
              {
                title: 'Industries',
                links: [
                  'EdTech',
                  'Coaching & Training Institutes',
                  'K12 Schools',
                  'Preschool & Play Schools',
                  'Online Degree Programmes',
                  'Higher Education',
                  'Study Abroad Consultants'
                ]
              },
              {
                title: 'Community',
                links: [
                  'Academy by Meritto',
                  'Illuminate by Meritto',
                  'Insights by Meritto',
                  'Founders Table',
                  'Videos',
                  'Quick Reads',
                  'Enrollymics by Meritto',
                  'Evolve by Meritto',
                  'Blog',
                  'Meritto AI Labs'
                ]
              },
              {
                title: 'Company',
                links: [
                  'About Us',
                  'Our Partners',
                  'Success Stories',
                  'Contact Us',
                  'Career',
                  'Media Kit',
                  'Security & Compliance'
                ]
              }
            ].map((group) => (
              <div className="crm-footer-link-col" key={group.title}>
                <h4>{group.title} &rarr;</h4>
                <ul>
                  {group.links.map((link) => (
                    <li key={link}><a href="/">{link}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="crm-footer-middle">
          <div className="crm-footer-middle-left">
            <img
              src={nopaperforms}
              alt="Nopaperforms logo"
              className="crm-footer-middle-logo"
              loading="lazy"
            />
            <p>All Rights Reserved © 2026 NoPaperForms Solutions Limited</p>
          </div>
          <div className="crm-footer-middle-right">
            <span>Our Businesses</span>
            <div className="crm-footer-business-logos">
              <img src={meritto} alt="Business logo 1" loading="lazy" />
              <img src={collexo} alt="Business logo 2" loading="lazy" />
              <img src={uniapply} alt="Business logo 3" loading="lazy" />
            </div>
          </div>
        </div>

        <div className="crm-footer-bottom">
          <a href="/">Privacy Policy</a>
          <span>|</span>
          <a href="/">Terms and Conditions</a>
          <span>|</span>
          <a href="/">Security &amp; Compliance</a>
        </div>
      </footer>


      {/* Floating Chat Widget */}
      <div className={`crm-chat-widget ${isChatOpen ? 'is-open' : ''}`}>
        {isChatOpen && (
          <div className="crm-chat-window">
            <div className="crm-chat-header">
              <div className="crm-chat-header-info">
                <div className="crm-chat-avatar-status">
                  <div className="crm-chat-avatar">AI</div>
                  <span className="crm-chat-status-dot"></span>
                </div>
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
                <span>10:24 AM</span>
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
        <button
          className="crm-chat-toggle-btn"
          onClick={toggleChat}
          aria-label={isChatOpen ? "Close chat" : "Open chat"}
        >
          {isChatOpen ? <X size={24} /> : <MessageCircle size={24} />}
          {!isChatOpen && <span className="crm-chat-notification">1</span>}
        </button>
      </div>

    </div>
  );
};

export default Security;
