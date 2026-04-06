import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from '../components/Footer';
const ACTION_LINKS = {
  learnMore: "/learn-more",
  login: "/login",
  scheduleDemo: "/schedule-demo",
};

const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <rect width="14" height="14" rx="3" fill="#3B82F6" />
    <path d="M3 7l3 3 5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const EmptyBox = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <rect width="14" height="14" rx="3" fill="white" stroke="#D1D5DB" strokeWidth="1.5" />
  </svg>
);

const UserCard = ({ name, avatar, permissions, delay }) => (
  <div
    style={{
      background: "white",
      borderRadius: "16px",
      padding: "18px 22px",
      boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
      display: "flex",
      alignItems: "flex-start",
      gap: "14px",
      minWidth: "260px",
      animation: `slideUp 0.6s ease ${delay}s both`,
    }}
  >
    <div
      style={{
        width: "48px",
        height: "48px",
        borderRadius: "50%",
        background: avatar === "male" ? "#FECACA" : "#FCA5A5",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "22px",
        flexShrink: 0,
      }}
    >
      {avatar === "male" ? "👨🏽" : "👩🏻"}
    </div>
    <div style={{ flex: 1 }}>
      <div style={{ fontWeight: 700, fontSize: "15px", color: "#111827", marginBottom: "10px", fontFamily: "'DM Sans', sans-serif" }}>
        {name}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 20px" }}>
        {permissions.map(({ label, checked }) => (
          <div key={label} style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", color: "#374151" }}>
            {checked ? <CheckIcon /> : <EmptyBox />}
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const NavItem = ({ label, hasDropdown }) => (
  <div
    className="nav-item"
    style={{
      display: "flex",
      alignItems: "center",
      gap: "8px",
      cursor: "pointer",
      color: "#1B1F2A",
      fontSize: "17px",
      fontWeight: 700,
      fontFamily: "'DM Sans', sans-serif",
      lineHeight: 1,
      padding: "6px 2px",
    }}
  >
    {label}
    {hasDropdown && (
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
        <path d="M4 5.25L7 8.25L10 5.25" stroke="#1B1F2A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )}
  </div>
);

const faqs = [
  { q: "What role does AI play in Meritto's User Management System?" },
  { q: "How does Meritto ensure secure handling of candidate information?" },
];

const footerColumns = [
  {
    title: "Product",
    items: [
      "Enrollment Cloud",
      "Education CRM",
      "Application Platform",
      "Payment Cloud",
      "Echo",
      "Niaa - The Education Chatbot",
      "Mobile App",
      "Admission Management Software",
    ],
  },
  {
    title: "Industries",
    items: [
      "EdTech",
      "Coaching & Training",
      "Institutes",
      "K12 Schools",
      "Preschool & Play Schools",
      "Online Degree Programmes",
      "Higher Education",
      "Study Abroad Consultants",
    ],
  },
  {
    title: "Community",
    items: [
      "Academy by Meritto",
      "Illuminate by Meritto",
      "Insights by Meritto",
      "Founders Table",
      "Videos",
      "Quick Reads",
      "Enrollmics by Meritto",
      "Evolve by Meritto",
      "Blog",
      "Meritto AI Labs",
    ],
  },
  {
    title: "Company",
    items: [
      "About Us",
      "Our Partners",
      "Success Stories",
      "Contact Us",
      "Career",
      "Media Kit",
      "Security & Compliance",
    ],
  },
];

const socialLinks = ["IN", "X", "F", "IG", "YT"];
const policyLinks = ["Privacy Policy", "Terms and Conditions", "Security & Compliance"];
const businessLogos = ["Logo 1", "Logo 2", "Logo 3"];

const ArrowIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path d="M4.5 9h9" stroke="#0F2B57" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M10.5 5.5L14 9l-3.5 3.5" stroke="#0F2B57" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const HeaderLogo = () => (
  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
    <svg width="28" height="22" viewBox="0 0 28 22" fill="none" aria-hidden="true">
      <path d="M0.8 2.2C0.8 1.21 1.61 0.4 2.6 0.4H6.1C7.09 0.4 7.9 1.21 7.9 2.2V19.8C7.9 20.79 7.09 21.6 6.1 21.6H2.6C1.61 21.6 0.8 20.79 0.8 19.8V2.2Z" fill="#F04D3E" />
      <path d="M11.1 11C11.1 6.44 14.8 2.75 19.35 2.75V19.25C14.8 19.25 11.1 15.56 11.1 11Z" fill="#4285F4" />
      <path d="M18.8 11C18.8 6.44 22.5 2.75 27.05 2.75V19.25C22.5 19.25 18.8 15.56 18.8 11Z" fill="#8EC5FF" />
      <circle cx="12.6" cy="16.8" r="1.8" fill="#20B76A" />
      <circle cx="26.1" cy="2.7" r="1.9" fill="#F5B000" />
    </svg>
    <span style={{ fontSize: "30px", fontWeight: 800, color: "#202124", letterSpacing: "-1.2px", lineHeight: 1 }}>meritto</span>
  </div>
);

const BrandMark = ({ size = 8 }) => (
  <div style={{ display: "flex", gap: `${Math.max(2, Math.round(size / 4))}px` }}>
    {["#FF4B4B", "#2563EB", "#F59E0B", "#10B981"].map((color, index) => (
      <div
        key={color}
        style={{
          width: `${size}px`,
          height: `${size}px`,
          background: color,
          borderRadius: "2px",
          transform: index % 2 === 1 ? `translateY(${Math.max(2, Math.round(size / 3))}px)` : "",
        }}
      />
    ))}
  </div>
);

const AppStoreBadge = ({ label, dark = false }) => (
  <button
    style={{
      width: "164px",
      border: "none",
      borderRadius: "14px",
      padding: "14px 18px",
      background: dark ? "#101A33" : "#546177",
      color: "white",
      fontSize: "16px",
      fontWeight: 700,
      fontFamily: "'DM Sans', sans-serif",
      cursor: "pointer",
      boxShadow: dark ? "0 8px 18px rgba(16, 26, 51, 0.16)" : "0 8px 18px rgba(84, 97, 119, 0.14)",
    }}
  >
    {label}
  </button>
);

const ActionButtonLink = ({ href, className, style, children }) => (
  <a
    href={href}
    className={className}
    style={{
      textDecoration: "none",
      ...style,
    }}
  >
    {children}
  </a>
);

function FooterSection() {
  return (
    <footer
      style={{
        background: "#FBFCFF",
        padding: "60px 66px 28px",
        borderTop: "1px solid #E8ECF4",
        position: "relative",
      }}
    >
      <div className="footer-top" style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: "52px", alignItems: "start" }}>
        <div style={{ paddingRight: "40px", borderRight: "1px solid #D8E0EE" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "22px" }}>
            <BrandMark size={10} />
            <h3 style={{ fontSize: "28px", fontWeight: 800, color: "#0F2B57", letterSpacing: "-0.5px" }}>Dummy Logo</h3>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "24px" }}>
            <a href="tel:+917303393210" style={{ color: "#0F2B57", textDecoration: "none", fontSize: "17px", fontWeight: 500 }}>
              +91-7303393210
            </a>
            <a href="mailto:connect@meritto.com" style={{ color: "#0F2B57", textDecoration: "none", fontSize: "17px", fontWeight: 500 }}>
              connect@meritto.com
            </a>
          </div>
          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", marginBottom: "18px" }}>
            {socialLinks.map((label) => (
              <button
                key={label}
                aria-label={label}
                style={{
                  width: "50px",
                  height: "50px",
                  borderRadius: "50%",
                  border: "1px solid #C9D9F2",
                  background: "transparent",
                  color: "#0F2B57",
                  fontSize: "15px",
                  fontWeight: 500,
                  cursor: "pointer",
                }}
              >
                {label}
              </button>
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <AppStoreBadge label="Google Play" dark />
            <AppStoreBadge label="App Store" />
          </div>
        </div>

        <div className="footer-columns" style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(170px, 1fr))", gap: "28px" }}>
          {footerColumns.map((column) => (
            <div key={column.title}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", marginBottom: "14px" }}>
                <h4 style={{ color: "#081F4D", fontSize: "21px", fontWeight: 700 }}>{column.title}</h4>
                <ArrowIcon />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {column.items.map((item) => (
                  <a
                    key={item}
                    href="/"
                    onClick={(event) => event.preventDefault()}
                    style={{
                      color: item === "K12 Schools" ? "#2563EB" : "#17345F",
                      fontSize: "17px",
                      lineHeight: 1.15,
                      textDecoration: "none",
                    }}
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ height: "1px", background: "#D8E0EE", margin: "40px 0 36px" }} />

      <div className="footer-bottom" style={{ display: "flex", justifyContent: "space-between", gap: "32px", alignItems: "flex-start", marginBottom: "28px" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
            <BrandMark size={10} />
            <h3 style={{ fontSize: "28px", fontWeight: 800, color: "#0F2B57", letterSpacing: "-0.5px" }}>Dummy Logo</h3>
          </div>
          <p style={{ color: "#070707ff", fontSize: "15px" }}>All Rights Reserved © 2026 NoPaperForms Solutions Limited</p>
        </div>

        <div style={{ minWidth: "330px" }}>
          <h4 style={{ color: "#081F4D", fontSize: "22px", fontWeight: 700, textAlign: "right", marginBottom: "18px" }}>Our Businesses</h4>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "18px", flexWrap: "wrap" }}>
            {businessLogos.map((label) => (
              <div
                key={label}
                style={{
                  minWidth: "96px",
                  padding: "16px 22px",
                  background: "white",
                  borderRadius: "12px",
                  color: "#0F2B57",
                  fontSize: "17px",
                  fontWeight: 700,
                  textAlign: "center",
                  boxShadow: "0 10px 24px rgba(15, 43, 87, 0.08)",
                }}
              >
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-policies" style={{ display: "flex", justifyContent: "center", gap: "36px", flexWrap: "wrap", color: "#50627F", fontSize: "17px" }}>
        {policyLinks.map((item) => (
          <a key={item} href="/" onClick={(event) => event.preventDefault()} style={{ color: "#50627F", textDecoration: "none" }}>
            {item}
          </a>
        ))}
      </div>
    </footer>
  );
}

function FAQSection() {
  const [open, setOpen] = useState(null);
  return (
    <section style={{ padding: "60px 120px 80px", background: "linear-gradient(180deg, #EFF6FF 0%, #F0F9FF 100%)" }}>
      <h2 style={{ fontSize: "28px", fontWeight: 800, color: "#111827", marginBottom: "32px", letterSpacing: "-0.5px" }}>
        Frequently Asked Questions
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "40px" }}>
        {faqs.map(({ q }, i) => (
          <div
            key={i}
            onClick={() => setOpen(open === i ? null : i)}
            style={{
              background: "white",
              borderRadius: "10px",
              padding: "18px 24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              cursor: "pointer",
              boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
              border: "1px solid #E5E7EB",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              {/* Green checkbox icon */}
              <div style={{ width: "20px", height: "20px", borderRadius: "4px", background: "#16A34A", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                  <path d="M2 5.5l3 3 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span style={{ fontSize: "15px", color: "#111827", fontWeight: 500 }}>{q}</span>
            </div>
            <span style={{ fontSize: "22px", color: "#6B7280", fontWeight: 300, lineHeight: 1, flexShrink: 0 }}>
              {open === i ? "−" : "+"}
            </span>
          </div>
        ))}
      </div>
      {/* Still have questions */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "16px" }}>
        <span style={{ fontSize: "15px", fontWeight: 600, color: "#111827" }}>Still Have questions?</span>
        <button style={{
          border: "1.5px solid #2563EB",
          background: "transparent",
          color: "#2563EB",
          borderRadius: "8px",
          padding: "10px 24px",
          fontSize: "15px",
          fontWeight: 600,
          cursor: "pointer",
          fontFamily: "'DM Sans', sans-serif",
          display: "flex",
          alignItems: "center",
          gap: "6px",
        }}>
          Email Us ›
        </button>
      </div>
    </section>
  );
}

export default function MerittoPage() {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", minHeight: "100vh", background: "#fff" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800;1,9..40,400&display=swap');
  
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .demo-btn:hover {
          background: #1D4ED8 !important;
          transform: translateY(-1px);
          box-shadow: 0 8px 20px rgba(37,99,235,0.35) !important;
        }
        .site-header {
          position: sticky;
          top: 0;
          z-index: 101;
          background: white;
          box-shadow: 0 1px 0 rgba(15, 43, 87, 0.05);
        }
        .top-announcement {
          background: #15254D;
          color: white;
          text-align: center;
          padding: 12px 20px 11px;
          font-size: 16px;
          font-weight: 700;
          line-height: 1.1;
          animation: fadeIn 0.4s ease;
        }
        .top-announcement-link {
          color: #3D7BFF;
          margin-left: 8px;
          font-weight: 500;
          text-decoration: none;
        }
        .meritto-nav {
          background: white;
          border-bottom: 1px solid #E6EAF2;
          padding: 0 58px 0 60px;
          min-height: 66px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
        }
        .nav-links {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 30px;
          flex: 1;
          margin-left: 42px;
        }
        .nav-actions {
          display: flex;
          align-items: center;
          gap: 22px;
          margin-left: auto;
          flex-shrink: 0;
        }
        .nav-item:hover { color: #2563EB; }
        .login-btn:hover { color: #2563EB; }
        .schedule-outline:hover { background: #2563EB !important; color: white !important; }
        .callback-btn { writing-mode: vertical-rl; text-orientation: mixed; }
        @media (max-width: 1200px) {
          .footer-top {
            grid-template-columns: 1fr !important;
          }
          .footer-top > div:first-child {
            border-right: none !important;
            border-bottom: 1px solid #D8E0EE;
            padding-right: 0 !important;
            padding-bottom: 32px;
          }
          .footer-columns {
            grid-template-columns: repeat(2, minmax(220px, 1fr)) !important;
          }
        }
        @media (max-width: 768px) {
          .top-announcement {
            font-size: 14px;
            padding: 10px 14px;
          }
          .meritto-nav {
            padding: 14px 18px;
            flex-wrap: wrap;
          }
          .nav-links {
            order: 3;
            width: 100%;
            margin-left: 0;
            justify-content: flex-start;
            flex-wrap: wrap;
            gap: 18px;
            padding-bottom: 8px;
          }
          .nav-actions {
            gap: 14px;
          }
          .footer-columns {
            grid-template-columns: 1fr !important;
          }
          .footer-bottom {
            flex-direction: column !important;
          }
          .footer-bottom h4 {
            text-align: left !important;
          }
          .footer-bottom > div:last-child,
          .footer-bottom > div:last-child > div {
            justify-content: flex-start !important;
          }
          .footer-policies {
            justify-content: flex-start !important;
            gap: 18px !important;
          }
        }
      `}</style>

      <Header />

      {/* Top Banner */}
      <div style={{
        display: "none",
        background: "#15254D",
        color: "white",
        textAlign: "center",
        padding: "12px 20px 11px",
        fontSize: "16px",
        fontWeight: 700,
        lineHeight: 1.1,
        animation: "fadeIn 0.4s ease",
      }}>
        Meet Mio AI, an industry-ready, high-performance agentic AI —{" "}
        <span style={{ color: "#60A5FA", cursor: "pointer", textDecoration: "underline" }}>Learn More →</span>
      </div>

      {/* Navbar */}
      <nav style={{
        display: "none",
        background: "white",
        borderBottom: "1px solid #F3F4F6",
        padding: "0 48px",
        alignItems: "center",
        justifyContent: "space-between",
        height: "68px",
        position: "sticky",
        top: 0,
        zIndex: 100,
        boxShadow: "0 1px 8px rgba(0,0,0,0.06)",
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div style={{ display: "flex", gap: "3px" }}>
            {["#FF4B4B", "#2563EB", "#F59E0B", "#10B981"].map((c, i) => (
              <div key={i} style={{ width: "7px", height: "7px", background: c, borderRadius: "2px", transform: i % 2 === 1 ? "translateY(3px)" : "" }} />
            ))}
          </div>
          <span style={{ fontSize: "20px", fontWeight: 800, color: "#111827", letterSpacing: "-0.5px" }}>meritto</span>
        </div>

        {/* Nav Links */}
        <div style={{ display: "flex", alignItems: "center", gap: "32px" }}>
          {["Product", "Solutions", "Community", "Resources", "Company"].map(item => (
            <NavItem key={item} label={item} hasDropdown />
          ))}
        </div>

        {/* Right Actions */}
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div className="login-btn" style={{ cursor: "pointer", fontSize: "15px", color: "#374151", fontWeight: 500, display: "flex", alignItems: "center", gap: "6px" }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="3" y="1" width="10" height="10" rx="5" stroke="#374151" strokeWidth="1.5" /><path d="M1 15c0-3.314 3.134-6 7-6s7 2.686 7 6" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" /></svg>
            Login →
          </div>
          <button
            className="schedule-outline"
            style={{
              border: "1.5px solid #2563EB",
              background: "transparent",
              color: "#2563EB",
              borderRadius: "8px",
              padding: "8px 20px",
              fontSize: "14px",
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.2s ease",
              fontFamily: "'DM Sans', sans-serif",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            Schedule a Demo ›
          </button>
        </div>
      </nav>

      {/* Breadcrumb */}
      <div style={{
        padding: "12px 48px",
        fontSize: "13px",
        color: "#6B7280",
        display: "flex",
        alignItems: "center",
        gap: "6px",
        background: "#FFF5F5",
      }}>
        <span style={{ cursor: "pointer" }}>🏠</span>
        <span>»</span>
        <span style={{ cursor: "pointer", color: "#374151" }}>Education Crm</span>
        <span>»</span>
        <span style={{ color: "#374151", fontWeight: 500 }}>User Management</span>
      </div>

      {/* Hero Section */}
      <section style={{
        background: "linear-gradient(135deg, #FFF0F0 0%, #FFE4E4 50%, #FFF5F5 100%)",
        padding: "60px 48px 80px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "40px",
        minHeight: "520px",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Decorative circles */}
        <div style={{ position: "absolute", top: "-60px", right: "30%", width: "200px", height: "200px", borderRadius: "50%", background: "rgba(252,165,165,0.15)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "-40px", left: "20%", width: "150px", height: "150px", borderRadius: "50%", background: "rgba(252,165,165,0.1)", pointerEvents: "none" }} />

        {/* Left: Text */}
        <div style={{ maxWidth: "480px", animation: "slideUp 0.6s ease 0.1s both" }}>
          <h1 style={{
            fontSize: "clamp(32px, 3.5vw, 48px)",
            fontWeight: 800,
            color: "#111827",
            lineHeight: 1.2,
            marginBottom: "32px",
            letterSpacing: "-1px",
          }}>
            User Management: Take Control of Your Data with Advanced User Management
          </h1>
          <button
            className="demo-btn"
            style={{
              background: "#2563EB",
              color: "white",
              border: "none",
              borderRadius: "10px",
              padding: "14px 32px",
              fontSize: "16px",
              fontWeight: 600, 
              cursor: "pointer",
              transition: "all 0.25s ease",
              fontFamily: "'DM Sans', sans-serif",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            Schedule a Demo ›
          </button>
        </div>

        {/* Right: Illustration + User Cards */}
        <div style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          gap: "24px",
          animation: "slideUp 0.6s ease 0.2s both",
          flexShrink: 0,
        }}>

          {/* User Cards stacked */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px", animation: "float 4s ease-in-out infinite" }}>
            <UserCard
              name="USER 1"
              avatar="male"
              delay={0.3}
              permissions={[
                { label: "View", checked: true },
                { label: "Edit", checked: true },
                { label: "Modify", checked: true },
                { label: "Mask", checked: true },
              ]}
            />

            <UserCard
              name="USER 2"
              avatar="female"
              delay={0.45}
              permissions={[
                { label: "View", checked: true },
                { label: "Edit", checked: false },
                { label: "Modify", checked: false },
                { label: "Mask", checked: false },
              ]}
            />
          </div>

          {/* Decorative Woman Figure */}
          <div style={{
            fontSize: "140px",
            lineHeight: 1,
            animation: "float 3.5s ease-in-out infinite 0.5s",
            filter: "drop-shadow(0 10px 30px rgba(0,0,0,0.1))",
          }}>
            👩‍💼
          </div>

          {/* Plant decoration */}
          <div style={{
            position: "absolute",
            bottom: "-20px",
            left: "30px",
            fontSize: "60px",
            animation: "float 5s ease-in-out infinite 1s",
          }}>
            🌿
          </div>
        </div>

        {/* Get a Callback Button */}
        <div
          style={{
            position: "fixed",
            right: 0,
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 99,
          }}
        >
          <div
            style={{
              background: "#16A34A",
              color: "white",
              padding: "16px 10px",
              borderRadius: "8px 0 0 8px",
              fontSize: "13px",
              fontWeight: 600,
              cursor: "pointer",
              writingMode: "vertical-rl",
              textOrientation: "mixed",
              transform: "rotate(180deg)",
              letterSpacing: "0.5px",
            }}
          >
            Get a Callback
          </div>
        </div>
      </section>

      {/* Why Section */}
      <section style={{ padding: "72px 120px", textAlign: "center", background: "white" }}>
        <h2 style={{
          fontSize: "30px",
          fontWeight: 800,
          color: "#111827",
          letterSpacing: "-0.5px",
          marginBottom: "16px",
        }}>
          Why do you need Advanced User Management?
        </h2>
        {/* Red underline accent */}
        <div style={{ width: "60px", height: "3px", background: "#DC2626", margin: "0 auto 40px", borderRadius: "2px" }} />

        <p style={{
          fontSize: "16px",
          color: "#374151",
          lineHeight: 1.8,
          maxWidth: "900px",
          margin: "0 auto 24px",
        }}>
          When it comes to managing admissions, it is imperative for educational organizations to establish the right authorization to their team members for accessing admission management functions. Due to a lack of channelized procedure at the administrative level, there was no way to manage access of specific data to users. This further led to data discrepancies within the admission teams and related data privacy issues, thus affecting the institution's brand reputation and ultimately, enrollments.
        </p>
        <p style={{
          fontSize: "16px",
          color: "#374151",
          lineHeight: 1.8,
          maxWidth: "900px",
          margin: "0 auto",
        }}>
          Meritto's Advanced User Management System allows an educational organization to create, manage and monitor the login sessions for each user and establish permissions for viewing, editing and managing lead or application data. Further, with Meritto's Advanced Data Masking feature, you can safely store and secure candidate information, optimize your team's bandwidth to deliver supreme user experiences and drive faster conversions.
        </p>
      </section>

      {/* What comprises Section */}
      <section style={{ padding: "72px 120px 40px", textAlign: "center", background: "white" }}>
        <h2 style={{
          fontSize: "30px",
          fontWeight: 800,
          color: "#111827",
          letterSpacing: "-0.5px",
          marginBottom: "16px",
        }}>
          What comprises Advanced User Management?
        </h2>
        {/* Red underline accent */}
        <div style={{ width: "60px", height: "3px", background: "#DC2626", margin: "0 auto 56px", borderRadius: "2px" }} />

        {/* Feature Tabs */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "0",
          borderTop: "1px solid #E5E7EB",
        }}>
          {[
            {
              label: "Advanced User Manager",
              active: true,
              icon: (
                <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
                  <circle cx="26" cy="26" r="26" fill="#FEE2E2" />
                  <rect x="14" y="20" width="24" height="18" rx="3" stroke="#DC2626" strokeWidth="1.5" fill="none" />
                  <circle cx="26" cy="16" r="5" stroke="#DC2626" strokeWidth="1.5" fill="none" />
                  <line x1="19" y1="27" x2="33" y2="27" stroke="#DC2626" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="19" y1="31" x2="29" y2="31" stroke="#DC2626" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              ),
            },
            {
              label: "Advanced Data Masking",
              active: false,
              icon: (
                <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
                  <circle cx="26" cy="26" r="26" fill="#FEE2E2" />
                  <rect x="16" y="16" width="20" height="20" rx="3" stroke="#DC2626" strokeWidth="1.5" fill="none" />
                  <path d="M21 26c0-2.76 2.24-5 5-5s5 2.24 5 5-2.24 5-5 5-5-2.24-5-5z" stroke="#DC2626" strokeWidth="1.5" fill="none" />
                  <circle cx="26" cy="26" r="2" fill="#DC2626" />
                  <line x1="14" y1="14" x2="38" y2="38" stroke="#DC2626" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              ),
            },
            {
              label: "User Activity Logs",
              active: false,
              icon: (
                <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
                  <circle cx="26" cy="26" r="26" fill="#FEE2E2" />
                  <rect x="15" y="13" width="22" height="26" rx="3" stroke="#DC2626" strokeWidth="1.5" fill="none" />
                  <line x1="19" y1="20" x2="33" y2="20" stroke="#DC2626" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="19" y1="25" x2="33" y2="25" stroke="#DC2626" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="19" y1="30" x2="27" y2="30" stroke="#DC2626" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              ),
            },
          ].map(({ label, active, icon }, i) => (
            <div
              key={label}
              style={{
                flex: 1,
                padding: "32px 20px 28px",
                borderRight: i < 2 ? "1px solid #E5E7EB" : "none",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "14px",
                cursor: "pointer",
                borderTop: active ? "3px solid #DC2626" : "3px solid transparent",
                marginTop: "-1px",
                transition: "all 0.2s ease",
              }}
            >
              {icon}
              <span style={{
                fontSize: "15px",
                fontWeight: active ? 700 : 500,
                color: active ? "#111827" : "#6B7280",
              }}>
                {label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Advanced User Manager Detail Section */}
      <section style={{ padding: "60px 120px", background: "white", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "60px" }}>
        <div style={{ maxWidth: "480px", flexShrink: 0 }}>
          <h3 style={{ fontSize: "26px", fontWeight: 800, color: "#111827", lineHeight: 1.3, marginBottom: "20px", letterSpacing: "-0.5px" }}>
            Manage user accounts securely with Advanced User Manager
          </h3>
          <p style={{ fontSize: "15px", color: "#374151", lineHeight: 1.85 }}>
            Create, manage and secure login credentials for each user with the advanced user manager feature. Establish secure authorization of resources and manage user permissions i.e. who can view, edit and modify admissions data based on the departmental roles of the user.
          </p>
        </div>

        {/* Right: Illustration */}
        <div style={{ position: "relative", flexShrink: 0, display: "flex", alignItems: "flex-end", justifyContent: "center", minWidth: "420px" }}>
          {/* Speech bubble card */}
          <div style={{
            position: "absolute",
            top: "0px",
            left: "20px",
            background: "white",
            borderRadius: "16px",
            padding: "20px 24px",
            boxShadow: "0 8px 32px rgba(0,0,0,0.10)",
            minWidth: "220px",
            zIndex: 2,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
              <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "#FECACA", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px" }}>👤</div>
              <span style={{ fontWeight: 700, fontSize: "14px", color: "#111827" }}>USER 1</span>
            </div>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: "10px" }}>
              <div style={{ width: "44px", height: "44px", borderRadius: "50%", background: "#DC2626", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <rect x="4" y="9" width="12" height="9" rx="2" fill="white" />
                  <path d="M7 9V6a3 3 0 016 0v3" stroke="white" strokeWidth="1.8" strokeLinecap="round" fill="none" />
                </svg>
              </div>
            </div>
            <div style={{ textAlign: "center", fontSize: "12px", fontWeight: 600, color: "#374151", marginBottom: "10px" }}>Password</div>
            <div style={{ display: "flex", gap: "6px", justifyContent: "center", marginBottom: "12px" }}>
              {[0, 1, 2, 3].map(i => (
                <div key={i} style={{ width: "28px", height: "28px", borderRadius: "6px", background: "#F3F4F6", border: "1px solid #E5E7EB", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#DC2626" }} />
                </div>
              ))}
              <div style={{ width: "28px", height: "28px", borderRadius: "6px", background: "#F3F4F6", border: "1px solid #E5E7EB" }} />
            </div>
            <div style={{ display: "flex", gap: "16px", justifyContent: "center" }}>
              {["Modify", "Mask"].map(label => (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "11px", color: "#6B7280" }}>
                  <div style={{ width: "12px", height: "12px", border: "1.5px solid #D1D5DB", borderRadius: "3px", background: "white" }} />
                  {label}
                </div>
              ))}
            </div>
          </div>

          <div style={{ fontSize: "180px", lineHeight: 1, marginTop: "120px", filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.08))" }}>
            👩‍💻
          </div>
          <div style={{ fontSize: "64px", lineHeight: 1, marginBottom: "8px" }}>🪴</div>
        </div>
      </section>

      {/* Advanced Data Masking Full Section */}
      <section style={{ padding: "60px 120px", background: "white", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "60px" }}>
        {/* Left: Illustration */}
        <div style={{ position: "relative", flexShrink: 0, minWidth: "380px", display: "flex", alignItems: "center", justifyContent: "center" }}>
          {/* Mock laptop screen */}
          <div style={{
            width: "360px",
            height: "240px",
            background: "#1E293B",
            borderRadius: "16px 16px 4px 4px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            boxShadow: "0 16px 48px rgba(0,0,0,0.15)",
          }}>
            {/* Lock icon on screen */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
              <div style={{ fontSize: "64px" }}>🔐</div>
              {/* Star rating ring */}
              <div style={{ display: "flex", gap: "4px" }}>
                {[0, 1, 2, 3, 4, 5].map(i => (
                  <span key={i} style={{ color: "#DC2626", fontSize: "14px" }}>★</span>
                ))}
              </div>
            </div>
            {/* Floating icons */}
            <div style={{ position: "absolute", top: "-24px", left: "-24px", width: "52px", height: "60px", background: "white", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>📄</div>
            <div style={{ position: "absolute", top: "-20px", right: "40px", width: "52px", height: "52px", background: "#FEE2E2", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px" }}>☁️</div>
            <div style={{ position: "absolute", top: "-16px", right: "-16px", width: "44px", height: "44px", background: "white", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>🔑</div>
            <div style={{ position: "absolute", bottom: "16px", left: "-20px", width: "44px", height: "44px", background: "#FEE2E2", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px" }}>🖼️</div>
            <div style={{ position: "absolute", bottom: "8px", right: "-16px", width: "44px", height: "44px", background: "#DC2626", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px" }}>📁</div>
            {/* Person sitting at laptop */}
            <div style={{ position: "absolute", bottom: "-32px", left: "-28px", fontSize: "72px", lineHeight: 1 }}>🧑‍💻</div>
            {/* Plant */}
            <div style={{ position: "absolute", bottom: "-28px", right: "12px", fontSize: "40px" }}>🌱</div>
          </div>
          {/* Laptop base */}
          <div style={{ position: "absolute", bottom: "-48px", width: "400px", height: "12px", background: "#E5E7EB", borderRadius: "0 0 8px 8px" }} />
        </div>

        {/* Right: Text */}
        <div style={{ maxWidth: "520px" }}>
          <h3 style={{ fontSize: "26px", fontWeight: 800, color: "#111827", lineHeight: 1.3, marginBottom: "20px", letterSpacing: "-0.5px" }}>
            Ensure optimum security with Advanced Data Masking
          </h3>
          <p style={{ fontSize: "15px", color: "#374151", lineHeight: 1.85, marginBottom: "20px" }}>
            Mask your sensitive admissions data and protect it from unauthorized user access with Meritto's Advanced Data Masking. Safely store, use and secure your leads and application information consistently while adhering to the privacy regulations of your institution and decide who gets to see what!
          </p>
          <p style={{ fontSize: "15px", color: "#374151", lineHeight: 1.85 }}>
            The beauty of Advanced Data Masking is that your teams can perform their set of duties, for example, counselors can make calls, marketing teams can send communications, finance teams can do reconciliation without accessing the applicants' email address or phone number. This ensures complete privacy of your applicants!
          </p>
        </div>
      </section>

      {/* User Activity Logs Section */}
      <section style={{ padding: "80px 120px 60px", background: "#FAFAFA", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "60px" }}>
        {/* Left: Text */}
        <div style={{ maxWidth: "480px", flexShrink: 0 }}>
          <h3 style={{ fontSize: "26px", fontWeight: 800, color: "#111827", lineHeight: 1.3, marginBottom: "20px", letterSpacing: "-0.5px" }}>
            Keep a track of all sessions with User Activity Logs
          </h3>
          <p style={{ fontSize: "15px", color: "#374151", lineHeight: 1.85 }}>
            With Meritto's cloud-based user management system, review and go through all activities and sessions logged in by your users. Each time a user adds, updates or removes a user, group or role, a user activity log event is entered. These logs also include all login, download, communication activity, among others.
          </p>
        </div>

        {/* Right: Dashboard Illustration */}
        <div style={{ flexShrink: 0, minWidth: "420px", position: "relative" }}>
          {/* Dashboard card */}
          <div style={{
            background: "white",
            borderRadius: "16px",
            padding: "20px",
            boxShadow: "0 8px 32px rgba(0,0,0,0.10)",
            minWidth: "340px",
          }}>
            {/* Header */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px", paddingBottom: "12px", borderBottom: "1px solid #F3F4F6" }}>
              <div style={{ width: "32px", height: "32px", borderRadius: "50%", background: "#FEE2E2", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px" }}>👤</div>
              <span style={{ fontWeight: 700, fontSize: "13px", color: "#111827", letterSpacing: "0.5px" }}>USER 1 ACTIVITY</span>
            </div>
            {/* Stat pills */}
            <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
              {[
                { label: "10,500", color: "#DC2626", icon: "📊" },
                { label: "8,500", color: "#F59E0B", icon: "⭐" },
                { label: "6,500", color: "#10B981", icon: "✅" },
              ].map(({ label, color, icon }) => (
                <div key={label} style={{ flex: 1, background: "#FFF5F5", borderRadius: "8px", padding: "8px 10px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ fontSize: "12px" }}>{icon}</span>
                  <span style={{ fontSize: "12px", fontWeight: 700, color }}>{label}</span>
                </div>
              ))}
            </div>
            {/* Bar chart */}
            <div style={{ display: "flex", alignItems: "flex-end", gap: "6px", height: "80px", marginBottom: "6px" }}>
              {[40, 65, 45, 80, 55, 70, 35, 90, 60, 75].map((h, i) => (
                <div key={i} style={{ flex: 1, height: `${h}%`, background: i % 2 === 0 ? "#FCA5A5" : "#FECACA", borderRadius: "4px 4px 0 0" }} />
              ))}
            </div>
            <div style={{ fontSize: "11px", color: "#9CA3AF", textAlign: "right" }}>Today</div>
          </div>

          {/* Small line chart card */}
          <div style={{
            position: "absolute",
            bottom: "-20px",
            right: "-32px",
            background: "white",
            borderRadius: "12px",
            padding: "12px 16px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.10)",
            minWidth: "140px",
          }}>
            <svg width="120" height="50" viewBox="0 0 120 50">
              <polyline points="0,40 20,30 40,35 60,15 80,25 100,10 120,20" fill="none" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          {/* Person illustration */}
          <div style={{ position: "absolute", left: "-80px", bottom: "0", fontSize: "90px", lineHeight: 1 }}>🧑‍💼</div>
        </div>
      </section>

      {/* Comparison Table Section */}
      <section style={{ padding: "60px 120px", background: "white" }}>
        <div style={{ maxWidth: "860px", margin: "0 auto", borderRadius: "20px", overflow: "hidden", boxShadow: "0 2px 16px rgba(0,0,0,0.07)" }}>
          {/* Header row */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", background: "#D1D5DB", borderRadius: "20px 20px 0 0" }}>
            <div style={{ padding: "20px 28px", fontWeight: 700, fontSize: "15px", color: "#1E3A5F" }}>Features</div>
            <div style={{ padding: "20px 28px", fontWeight: 700, fontSize: "15px", color: "#1E3A5F", textAlign: "center", lineHeight: 1.4 }}>
              Meritto Advanced<br />User Manager
            </div>
            <div style={{ padding: "20px 28px", fontWeight: 700, fontSize: "15px", color: "#1E3A5F", textAlign: "center", lineHeight: 1.4 }}>
              Other User<br />Management<br />Platforms
            </div>
          </div>

          {/* Data rows */}
          {[
            { feature: "Advanced User Management", meritto: "Yes", other: "No" },
            { feature: "User Activity Logs", meritto: "Yes", other: "Limited" },
            { feature: "Task Execution with Advanced Data Masking", meritto: "Yes", other: "No" },
          ].map(({ feature, meritto, other }, i) => (
            <div
              key={feature}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                background: i % 2 === 0 ? "#F9FAFB" : "white",
                borderBottom: "1px solid #F3F4F6",
              }}
            >
              <div style={{ padding: "18px 28px", fontSize: "15px", color: "#374151" }}>{feature}</div>
              <div style={{ padding: "18px 28px", textAlign: "center", fontWeight: 600, fontSize: "15px", color: "#16A34A" }}>{meritto}</div>
              <div style={{ padding: "18px 28px", textAlign: "center", fontWeight: 600, fontSize: "15px", color: "#DC2626" }}>{other}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection />

      {/* CTA Banner */}
      <section style={{
        background: "#0F172A",
        padding: "56px 120px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "40px",
      }}>
        <div>
          <h2 style={{ fontSize: "30px", fontWeight: 800, color: "white", marginBottom: "12px", letterSpacing: "-0.5px" }}>
            Ready to get started?
          </h2>
          <p style={{ fontSize: "15px", color: "#94A3B8" }}>
            Let us walk you through our product and what you can achieve with it.
          </p>
        </div>
        <ActionButtonLink href={ACTION_LINKS.scheduleDemo} style={{
          background: "#2563EB",
          color: "white",
          borderRadius: "10px",
          padding: "14px 32px",
          fontSize: "15px",
          fontWeight: 600,
          cursor: "pointer",
          whiteSpace: "nowrap",
          fontFamily: "'DM Sans', sans-serif",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          flexShrink: 0,
        }}>
          Schedule a demo ›
        </ActionButtonLink>
      </section>

      <Footer />
    </div>
  );
}
