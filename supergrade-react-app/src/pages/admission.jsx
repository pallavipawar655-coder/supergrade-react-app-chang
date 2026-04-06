import { useState } from "react";
import "./admission.css";
import Header from "../components/Header";

// ================================================================
// 🔗 APNI LINKS YAHAN SET KARO — Sirf yahi ek jagah edit karni hai
// ================================================================
const LINKS = {
  LOGIN:         "https://your-login-page.com",        // Login button link
  // SCHEDULE_DEMO — Yeh button ab same page pe form tak scroll karta hai (link nahi chahiye)
  LEARN_MORE:    "https://your-learn-more-page.com",   // Learn More (banner) link
  // --- Section-wise "Learn more" links ---
  LEARN_MORE_PAYMENT:      "https://your-payment-page.com",
  LEARN_MORE_QUERY:        "https://your-query-page.com",
  LEARN_MORE_POST_APP:     "https://your-postapp-page.com",
};
// ================================================================


const NAV_ITEMS = [
  { label: "Product", hasDropdown: true },
  { label: "Solutions", hasDropdown: true },
  { label: "Community", hasDropdown: true },
  { label: "Resources", hasDropdown: true },
  { label: "Company", hasDropdown: true },
];

function MerittoLogo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
      <svg width="32" height="28" viewBox="0 0 32 28" fill="none">
        <rect x="0" y="10" width="8" height="18" rx="2" fill="#E8423F" />
        <rect x="10" y="5" width="8" height="23" rx="2" fill="#F5A623" />
        <rect x="20" y="0" width="8" height="28" rx="2" fill="#4A90D9" />
      </svg>
      <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "22px", color: "#1a1a2e", letterSpacing: "-0.5px" }}>
        meritto
      </span>
    </div>
  );
}

function Navbar() {
  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 100,
      background: "white",
      borderBottom: "1px solid #e8edf2",
      padding: "0 40px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      height: "64px",
      boxShadow: "0 1px 8px rgba(0,0,0,0.05)"
    }}>
      <MerittoLogo />
      <div style={{ display: "flex", alignItems: "center", gap: "32px" }}>
        {NAV_ITEMS.map(item => (
          <button key={item.label} style={{
            background: "none", border: "none", cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "15px",
            color: "#2d3748", display: "flex", alignItems: "center", gap: "4px",
            padding: "4px 0",
          }}>
            {item.label}
            {item.hasDropdown && (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 5l4 4 4-4" stroke="#2d3748" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </button>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <a href={LINKS.LOGIN} className="btn-login" target="_blank" rel="noopener noreferrer">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          Login →
        </a>
        <button className="btn-schedule-demo" onClick={() => document.getElementById('demo-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' })}>
          Schedule a Demo ›
        </button>
      </div>
    </nav>
  );
}

function DemoForm() {
  const [form, setForm] = useState({ name: "", email: "", mobile: "", website: "", countryCode: "+91" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

  const inputStyle = {
    width: "100%", padding: "12px 16px",
    border: "1px solid #dde3ec", borderRadius: "8px",
    fontFamily: "'DM Sans', sans-serif", fontSize: "15px",
    color: "#2d3748", background: "white", outline: "none",
    boxSizing: "border-box", transition: "border-color 0.2s",
  };

  const labelStyle = {
    display: "block", fontFamily: "'DM Sans', sans-serif",
    fontSize: "14px", fontWeight: 500, color: "#374151", marginBottom: "6px"
  };

  return (
    <div id="demo-form" style={{
      background: "white", borderRadius: "16px", padding: "36px 32px",
      boxShadow: "0 8px 40px rgba(0,0,0,0.12)",
      width: "360px", flexShrink: 0,
    }}>
      <h2 style={{
        fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "24px",
        color: "#1a1a2e", textAlign: "center", margin: "0 0 28px"
      }}>
        See Meritto in Action
      </h2>

      {submitted ? (
        <div style={{ textAlign: "center", padding: "20px 0" }}>
          <div style={{ fontSize: "48px", marginBottom: "16px" }}>✅</div>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "16px", color: "#374151" }}>
            Thank you! We'll be in touch soon.
          </p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div>
            <label style={labelStyle}>Name *</label>
            <input style={inputStyle} placeholder="" value={form.name} onChange={handleChange("name")}
              onFocus={e => e.target.style.borderColor = "#3b82f6"}
              onBlur={e => e.target.style.borderColor = "#dde3ec"} />
          </div>
          <div>
            <label style={labelStyle}>Email Address *</label>
            <input style={inputStyle} type="email" placeholder="" value={form.email} onChange={handleChange("email")}
              onFocus={e => e.target.style.borderColor = "#3b82f6"}
              onBlur={e => e.target.style.borderColor = "#dde3ec"} />
          </div>
          <div>
            <label style={labelStyle}>Mobile Number *</label>
            <div style={{ display: "flex", gap: "8px" }}>
              <select value={form.countryCode} onChange={handleChange("countryCode")} style={{
                ...inputStyle, width: "80px", flexShrink: 0, cursor: "pointer"
              }}>
                <option>+91</option>
                <option>+1</option>
                <option>+44</option>
                <option>+61</option>
              </select>
              <input style={inputStyle} type="tel" placeholder="" value={form.mobile} onChange={handleChange("mobile")}
                onFocus={e => e.target.style.borderColor = "#3b82f6"}
                onBlur={e => e.target.style.borderColor = "#dde3ec"} />
            </div>
          </div>
          <div>
            <label style={labelStyle}>Organization Website *</label>
            <input style={inputStyle} type="url" placeholder="" value={form.website} onChange={handleChange("website")}
              onFocus={e => e.target.style.borderColor = "#3b82f6"}
              onBlur={e => e.target.style.borderColor = "#dde3ec"} />
          </div>
          <button
            onClick={() => { if (form.name && form.email && form.mobile && form.website) setSubmitted(true); }}
            style={{
              width: "100%", padding: "14px", borderRadius: "8px",
              background: "linear-gradient(135deg, #3b5fe2 0%, #2563eb 100%)",
              border: "none", color: "white", cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "16px",
              marginTop: "4px", transition: "opacity 0.2s, transform 0.1s",
              boxShadow: "0 4px 16px rgba(59,91,226,0.35)"
            }}
            onMouseEnter={e => { e.currentTarget.style.opacity = "0.92"; e.currentTarget.style.transform = "translateY(-1px)"; }}
            onMouseLeave={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "translateY(0)"; }}
          >
            Request a Demo
          </button>
        </div>
      )}
    </div>
  );
}

function HeroSection() {
  return (
    <section style={{
      background: "linear-gradient(135deg, #deeaf8 0%, #e8f1fb 50%, #d6e8f7 100%)",
      padding: "80px 80px 90px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      gap: "60px", minHeight: "480px",
      position: "relative", overflow: "hidden"
    }}>
      {/* Background decoration */}
      <div style={{
        position: "absolute", right: "-60px", top: "-60px",
        width: "400px", height: "400px", borderRadius: "50%",
        background: "rgba(255,255,255,0.15)", pointerEvents: "none"
      }} />

      <div style={{ flex: 1, maxWidth: "580px" }}>
        {/* Breadcrumb */}
        <div style={{
          display: "flex", alignItems: "center", gap: "8px", marginBottom: "32px",
          fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "#555"
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          </svg>
          <span>»</span>
          <span>Application Automation</span>
          <span>»</span>
          <span>Student Admission Portal</span>
        </div>

        <h1 style={{
          fontFamily: "'DM Sans', sans-serif", fontWeight: 800,
          fontSize: "clamp(36px, 4vw, 52px)", lineHeight: 1.15,
          color: "#1a1a2e", margin: "0 0 20px"
        }}>
          Your all-in-one<br />
          <span style={{
            borderBottom: "4px solid #2563eb",
            paddingBottom: "4px", display: "inline-block"
          }}>
            Student Admission Portal
          </span>
        </h1>

        <p style={{
          fontFamily: "'DM Sans', sans-serif", fontSize: "17px",
          lineHeight: 1.7, color: "#4a5568", maxWidth: "500px", margin: 0
        }}>
          Guide your prospective students through every step of the enrollment journey—from
          application to payment—on a single, easy-to-use, and purpose-built platform
        </p>
      </div>

      <DemoForm />

      {/* Callback tab */}
      <div style={{
        position: "fixed", right: 0, top: "50%", transform: "translateY(-50%)",
        background: "#22c55e", color: "white", writingMode: "vertical-rl",
        textOrientation: "mixed", padding: "16px 10px",
        fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "13px",
        cursor: "pointer", borderRadius: "8px 0 0 8px",
        letterSpacing: "0.5px", zIndex: 50
      }}>
        Get a Callback
      </div>
    </section>
  );
}

function TransformSection() {
  return (
    <section style={{
      padding: "80px 80px 60px",
      background: "white", textAlign: "center"
    }}>
      <h2 style={{
        fontFamily: "'DM Sans', sans-serif", fontWeight: 800,
        fontSize: "clamp(24px, 3vw, 36px)", color: "#1a1a2e",
        margin: "0 0 20px", lineHeight: 1.3
      }}>
        Transform your admissions with a unified and<br />fully customizable platform
      </h2>
      <p style={{
        fontFamily: "'DM Sans', sans-serif", fontSize: "16px",
        color: "#6b7280", maxWidth: "760px", margin: "0 auto 16px",
        lineHeight: 1.8
      }}>
        In a competitive educational landscape, delivering a seamless and personalized admission
        experience is critical for enrollment success. Educational institutions need a platform
        that adapts to their unique workflows and student journeys — guiding students from
        start to finish.
      </p>
      <p style={{
        fontFamily: "'DM Sans', sans-serif", fontSize: "16px",
        color: "#6b7280", maxWidth: "820px", margin: "0 auto",
        lineHeight: 1.8
      }}>
        With a student-centric design, the portal provides personalized guidance and clear navigation,
        helping students stay on track and build confidence throughout the admission journey. By
        leveraging Meritto, you streamline operations while elevating the student experience,
        positioning your institution as a leader in modern admissions. This isn't just about
        improving processes—it's about creating a seamless, intuitive enrollment journey that builds
        trust and confidence in your prospective students, so you can grow your admissions seamlessly.
      </p>
    </section>
  );
}

function CalloutBubble({ text, color, style }) {
  return (
    <div style={{
      background: color, borderRadius: "12px",
      padding: "12px 18px",
      fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "15px",
      color: "white", lineHeight: 1.4,
      boxShadow: "0 4px 16px rgba(0,0,0,0.18)",
      maxWidth: "220px",
      position: "absolute",
      ...style
    }}>
      {text}
    </div>
  );
}

function SideLabel({ text, style }) {
  return (
    <div style={{
      fontFamily: "'DM Sans', sans-serif", fontSize: "16px", fontWeight: 600,
      color: "white", lineHeight: 1.4, maxWidth: "160px",
      position: "absolute",
      ...style
    }}>
      {text}
    </div>
  );
}

function DashboardMockup() {
  return (
    <div style={{
      borderRadius: "16px", overflow: "hidden",
      border: "3px solid #2a2a5a",
      boxShadow: "0 24px 60px rgba(0,0,0,0.35)",
      background: "white",
      width: "100%", maxWidth: "680px",
    }}>
      {/* Top bar */}
      <div style={{
        background: "#1e2a6e", padding: "8px 16px",
        display: "flex", alignItems: "center", justifyContent: "center",
        gap: "12px"
      }}>
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "#aab", fontWeight: 500 }}>
          Last Date to apply UG Application Form
        </span>
        {["22 Days","4 Hrs","49 Mins","44 Secs"].map((t, i) => (
          <div key={i} style={{
            background: "#e53e3e", borderRadius: "4px", padding: "2px 8px",
            fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "white", fontWeight: 700
          }}>{t}</div>
        ))}
      </div>

      {/* Main content */}
      <div style={{ display: "flex", height: "360px" }}>
        {/* Sidebar */}
        <div style={{ width: "160px", borderRight: "1px solid #e8edf2", padding: "16px 0", flexShrink: 0 }}>
          <div style={{
            fontFamily: "'DM Sans', sans-serif", fontSize: "15px", fontWeight: 700,
            color: "#1a1a2e", padding: "0 16px 12px"
          }}>University</div>
          {["Dashboard","All Application Form(s)","My Payments","My Queries","My Communication","Life at University","Placements"].map((item, i) => (
            <div key={item} style={{
              padding: "8px 16px",
              fontFamily: "'DM Sans', sans-serif", fontSize: "12px",
              color: i === 0 ? "#e53e3e" : "#555",
              fontWeight: i === 0 ? 700 : 400,
              background: i === 0 ? "#fff5f5" : "transparent",
              cursor: "pointer"
            }}>{item}</div>
          ))}
        </div>

        {/* Dashboard body */}
        <div style={{ flex: 1, padding: "16px", overflow: "hidden" }}>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "16px", color: "#1a1a2e" }}>Dashboard</div>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "#888", marginBottom: "10px" }}>Welcome Ayela</div>

          {/* Banner */}
          <div style={{
            background: "linear-gradient(90deg, #1e2a6e 0%, #2a3a8e 100%)",
            borderRadius: "10px", padding: "18px 20px", marginBottom: "12px",
            display: "flex", alignItems: "center", justifyContent: "space-between",
            position: "relative", overflow: "hidden", height: "80px"
          }}>
            <div style={{ width: "80px", height: "80px", background: "#ddd", borderRadius: "8px", position: "absolute", left: 0, top: 0, overflow: "hidden" }}>
              <div style={{ width: "100%", height: "100%", background: "linear-gradient(135deg, #c8d8e8, #e8c8a8)" }} />
            </div>
            <div style={{ marginLeft: "90px" }}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "14px", color: "white" }}>Setting New Placement Records</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#aac" }}>2000+ students selected at a package of ₹10–₹64 Lakh</div>
            </div>
          </div>

          {/* Status pills */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
            <div style={{ background: "#e53e3e", borderRadius: "20px", padding: "5px 14px", fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "white", fontWeight: 600, display: "flex", alignItems: "center", gap: "6px" }}>
              <span style={{ background: "white", color: "#e53e3e", borderRadius: "50%", width: "18px", height: "18px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: 800 }}>01</span>
              Application(s) In-Progress
            </div>
            <div style={{ border: "1px solid #ddd", borderRadius: "20px", padding: "5px 14px", fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#555", display: "flex", alignItems: "center", gap: "6px" }}>
              <span style={{ border: "1px solid #ddd", borderRadius: "50%", width: "18px", height: "18px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px" }}>01</span>
              Application(s) Completed
            </div>
            <span style={{ marginLeft: "auto", fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#2563eb", fontWeight: 600 }}>Apply New Application →</span>
          </div>

          {/* Application card */}
          <div style={{ border: "1px solid #e8edf2", borderRadius: "8px", padding: "12px 16px", marginBottom: "12px" }}>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "13px", color: "#1a1a2e", marginBottom: "8px" }}>UG Application Form 2024</div>
            <div style={{ display: "flex", gap: "24px", marginBottom: "10px" }}>
              <div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px", color: "#999" }}>Application No.</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#333", fontWeight: 600 }}>UNI102024A</div>
              </div>
              <div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px", color: "#999" }}>Application Submitted On</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#333" }}>-</div>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#2563eb", fontWeight: 600 }}>Continue Application →</div>
              <div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px", color: "#999", marginBottom: "4px" }}>Enrollment Journey</div>
                {["Application Initiated","Application Completed","Exam Slot Booking","Offer Letter","Enrolled"].map((step, i) => (
                  <div key={step} style={{ display: "flex", alignItems: "center", gap: "4px", marginBottom: "2px" }}>
                    <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: i < 2 ? "#22c55e" : "#e5e7eb", flexShrink: 0 }} />
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "9px", color: i < 2 ? "#16a34a" : "#9ca3af" }}>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Scholarship card */}
          <div style={{ border: "1px solid #e8edf2", borderRadius: "8px", padding: "10px 14px", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "12px", color: "#1a1a2e", marginBottom: "4px" }}>Scholarship Applications Open</div>
              {["Avail scholarships of up to 1,00,000 per annum","Shortlisting to be made based on a qualifying examination","Applications due by 31 December, 2024"].map(item => (
                <div key={item} style={{ display: "flex", gap: "4px", marginBottom: "2px" }}>
                  <span style={{ color: "#e53e3e", fontWeight: 700, fontSize: "11px" }}>•</span>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px", color: "#555" }}>{item}</span>
                </div>
              ))}
            </div>
            <button style={{ background: "#2563eb", color: "white", border: "none", borderRadius: "6px", padding: "6px 12px", fontFamily: "'DM Sans', sans-serif", fontSize: "11px", fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0 }}>Apply Now</button>
          </div>
        </div>

        {/* Right: student image placeholder */}
        <div style={{ width: "120px", flexShrink: 0, overflow: "hidden" }}>
          <div style={{ width: "100%", height: "100%", background: "linear-gradient(135deg, #c8e6c9, #a5d6a7)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#4caf50" strokeWidth="1.5">
              <circle cx="12" cy="8" r="4"/>
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ background: "#1e2a6e", padding: "8px 16px", display: "flex", alignItems: "center" }}>
        <MerittoLogo />
      </div>
    </div>
  );
}

function DashboardShowcase() {
  return (
    <section style={{
      background: "linear-gradient(180deg, white 0%, white 15%, #1e2a6e 15%, #1e2a6e 100%)",
      padding: "0 0 80px",
    }}>
      <div style={{ position: "relative", maxWidth: "1200px", margin: "0 auto", padding: "0 60px" }}>
        {/* Callout top-right */}
        <CalloutBubble
          text="Add a countdown, run a campaign, and everything that works for you"
          color="#1e3a8a"
          style={{ top: "80px", right: "20px", zIndex: 10 }}
        />

        {/* Dashboard centered */}
        <div style={{ display: "flex", justifyContent: "center", paddingTop: "40px", position: "relative", zIndex: 5 }}>
          <DashboardMockup />
        </div>

        {/* Side labels on dark bg */}
        <SideLabel text="Shape the navigation experience to fit your needs" style={{ left: "20px", top: "200px" }} />
        <SideLabel text="Add blocks to enhance decision making" style={{ left: "20px", bottom: "120px" }} />
        <SideLabel text="Communicate your USPs" style={{ right: "20px", bottom: "180px" }} />
        <SideLabel text="Keep students connected and on track" style={{ right: "20px", bottom: "60px" }} />

        {/* Callout inside mockup area */}
        <CalloutBubble
          text="Add key details in front"
          color="#1e3a8a"
          style={{ bottom: "200px", left: "50%", transform: "translateX(-80px)", zIndex: 10 }}
        />

        {/* Arrow decorations - simple SVG arrows */}
        <svg style={{ position: "absolute", top: "160px", left: "180px", zIndex: 6, pointerEvents: "none" }} width="120" height="80" viewBox="0 0 120 80">
          <path d="M10,10 Q60,60 110,50" stroke="#f59e0b" strokeWidth="2" fill="none" strokeLinecap="round"/>
          <polygon points="105,44 115,52 102,56" fill="#f59e0b"/>
        </svg>
        <svg style={{ position: "absolute", bottom: "160px", left: "190px", zIndex: 6, pointerEvents: "none" }} width="120" height="80" viewBox="0 0 120 80">
          <path d="M10,70 Q60,30 110,40" stroke="#e53e3e" strokeWidth="2" fill="none" strokeLinecap="round"/>
          <polygon points="105,35 115,43 102,47" fill="#e53e3e"/>
        </svg>
        <svg style={{ position: "absolute", bottom: "140px", right: "180px", zIndex: 6, pointerEvents: "none" }} width="120" height="80" viewBox="0 0 120 80">
          <path d="M110,10 Q60,60 10,50" stroke="#22c55e" strokeWidth="2" fill="none" strokeLinecap="round"/>
          <polygon points="15,44 5,52 18,56" fill="#22c55e"/>
        </svg>
      </div>
    </section>
  );
}

function AnnouncementBanner() {
  return (
    <div style={{
      background: "#1a1a2e", color: "white",
      padding: "10px 20px", textAlign: "center",
      fontFamily: "'DM Sans', sans-serif", fontSize: "14px",
      display: "flex", alignItems: "center", justifyContent: "center", gap: "8px"
    }}>
      <span>Meet Mio AI, an industry-ready, high-performance agentic AI -</span>
      <a href={LINKS.LEARN_MORE} className="announcement-banner__learn" target="_blank" rel="noopener noreferrer" style={{
        color: "#60a5fa", textDecoration: "none", fontWeight: 600,
        display: "flex", alignItems: "center", gap: "4px"
      }}>
        Learn More →
      </a>
    </div>
  );
}

// ── Slide 3 mockup: Enrollment Dashboard ──────────────────────────────────────
function EnrollmentDashboardMockup() {
  return (
    <div style={{
      borderRadius: "14px", overflow: "hidden",
      border: "2px solid #d1d9e6",
      boxShadow: "0 16px 48px rgba(0,0,0,0.14)",
      background: "white",
      width: "100%", maxWidth: "520px",
      position: "relative",
    }}>
      {/* Top chrome bar */}
      <div style={{
        background: "#f3f4f6", borderBottom: "1px solid #e5e7eb",
        padding: "8px 14px", display: "flex", alignItems: "center", justifyContent: "space-between"
      }}>
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#888", fontWeight: 500 }}>ABC University Logo</span>
        <div style={{ display: "flex", gap: "6px" }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#555", fontWeight: 600 }}>Dashboard</span>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px", color: "#888" }}>Welcome Thanvi</span>
        </div>
        <div style={{ display: "flex", gap: "4px" }}>
          <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#e5e7eb" }} />
          <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#e5e7eb" }} />
        </div>
      </div>

      {/* Body */}
      <div style={{ display: "flex", height: "240px" }}>
        {/* Sidebar */}
        <div style={{ width: "110px", borderRight: "1px solid #e8edf2", background: "#fafafa", padding: "10px 0", flexShrink: 0 }}>
          {["ABC Institute of Eminence"].map(t => (
            <div key={t} style={{ padding: "6px 10px", fontFamily: "'DM Sans', sans-serif", fontSize: "10px", color: "#555", fontWeight: 600 }}>{t}</div>
          ))}
          <div style={{ height: "8px" }} />
          {["", "", "", "", "", ""].map((_, i) => (
            <div key={i} style={{ margin: "6px 10px", height: "8px", background: "#e5e7eb", borderRadius: "4px" }} />
          ))}
        </div>

        {/* Main */}
        <div style={{ flex: 1, overflow: "hidden", position: "relative" }}>
          {/* University banner image */}
          <div style={{
            height: "110px", background: "linear-gradient(135deg, #bfcfe0 0%, #d4e2ef 50%, #c8d8e6 100%)",
            display: "flex", alignItems: "center", justifyContent: "center", position: "relative"
          }}>
            {/* building silhouette */}
            <svg width="100%" height="110" viewBox="0 0 400 110" preserveAspectRatio="xMidYMid slice">
              <rect width="400" height="110" fill="#c8d8e8" />
              <rect x="60" y="30" width="280" height="80" fill="#b0c4d8" rx="4" />
              <rect x="80" y="20" width="240" height="20" fill="#a0b4c8" rx="2" />
              {[100,140,180,220,260].map(x => (
                <rect key={x} x={x} y="50" width="16" height="40" fill="#8090a8" rx="2" />
              ))}
            </svg>
            {/* Explore schools card */}
            <div style={{
              position: "absolute", right: "8px", top: "8px",
              background: "white", borderRadius: "8px", padding: "6px 10px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.12)", fontSize: "9px",
              fontFamily: "'DM Sans', sans-serif", fontWeight: 600, color: "#555"
            }}>
              Explore our Schools
              <div style={{ height: "30px", marginTop: "4px", background: "linear-gradient(135deg, #d4e8d4, #c0dcc0)", borderRadius: "4px" }} />
            </div>
          </div>

          {/* Bottom text area */}
          <div style={{ padding: "8px 12px" }}>
            {[120, 100, 80].map((w, i) => (
              <div key={i} style={{ height: "8px", background: "#e5e7eb", borderRadius: "4px", width: `${w}px`, marginBottom: "6px" }} />
            ))}
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px", color: "#888" }}>You have 3 Onc...</div>
          </div>
        </div>
      </div>

      {/* Countdown popup overlay */}
      <div style={{
        position: "absolute", bottom: "24px", right: "12px",
        background: "white", border: "2px solid #3b82f6", borderRadius: "10px",
        padding: "10px 14px", boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
        zIndex: 10
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px", color: "#555", fontWeight: 500 }}>
            Last date for UG application form is
          </span>
          <span style={{ cursor: "pointer", color: "#999", fontSize: "12px" }}>✕</span>
        </div>
        <div style={{ display: "flex", gap: "6px" }}>
          {[["2","Days"],["6","Hours"],["39","Minutes"],["19","Seconds"]].map(([num, label]) => (
            <div key={label} style={{
              background: "#f59e0b", borderRadius: "6px", padding: "6px 10px",
              textAlign: "center", minWidth: "40px"
            }}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 800, fontSize: "16px", color: "white" }}>{num}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "8px", color: "white", opacity: 0.85 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div style={{ background: "#1e2a6e", padding: "6px 14px" }}>
        <MerittoLogo />
      </div>
    </div>
  );
}

// ── Slide: Flexible navigation mockup ─────────────────────────────────────────
function FlexNavMockup() {
  return (
    <div style={{
      borderRadius: "14px", overflow: "hidden",
      border: "2px solid #d1d9e6",
      boxShadow: "0 16px 48px rgba(0,0,0,0.14)",
      background: "white",
      width: "100%", maxWidth: "520px",
    }}>
      {/* Top chrome */}
      <div style={{
        background: "#f3f4f6", borderBottom: "1px solid #e5e7eb",
        padding: "8px 14px", display: "flex", alignItems: "center", justifyContent: "space-between"
      }}>
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#888", fontWeight: 500 }}>ABC University Logo</span>
        <div>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", fontWeight: 700, color: "#1a1a2e" }}>Dashboard</span>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px", color: "#888", marginLeft: "6px" }}>Welcome Thanvi</span>
        </div>
        <div style={{ display: "flex", gap: "4px" }}>
          <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#e5e7eb" }} />
          <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#e5e7eb" }} />
        </div>
      </div>

      {/* Body */}
      <div style={{ display: "flex", height: "280px" }}>
        {/* Sidebar */}
        <div style={{ width: "140px", borderRight: "1px solid #e8edf2", background: "#fff", padding: "10px 0", flexShrink: 0 }}>
          {["Dashboard","All Application Form(s)","My Payments","My Queries","My Communication","Admissions","Life at ABC"].map((item, i) => (
            <div key={item} style={{
              padding: "8px 14px",
              fontFamily: "'DM Sans', sans-serif", fontSize: "11px",
              color: i === 0 ? "#f59e0b" : "#555",
              fontWeight: i === 0 ? 700 : 400,
              borderLeft: i === 0 ? "3px solid #f59e0b" : "3px solid transparent",
              background: i === 0 ? "#fffbf0" : "transparent",
            }}>{item}</div>
          ))}
        </div>

        {/* Main */}
        <div style={{ flex: 1, padding: "14px", overflow: "hidden" }}>
          {/* Campus banner */}
          <div style={{
            height: "80px", borderRadius: "8px", marginBottom: "12px", overflow: "hidden",
            background: "linear-gradient(135deg, #b8ccd8, #c8d8e0)"
          }}>
            <svg width="100%" height="80" viewBox="0 0 360 80" preserveAspectRatio="xMidYMid slice">
              <rect width="360" height="80" fill="#c0d0e0" />
              <rect x="40" y="20" width="280" height="60" fill="#a8bcd0" rx="3" />
              {[60,100,140,180,220,260].map(x => (
                <rect key={x} x={x} y="32" width="12" height="28" fill="#7890a8" rx="1" />
              ))}
            </svg>
          </div>

          {/* PG Application Form card */}
          <div style={{ border: "1px solid #e8edf2", borderRadius: "8px", padding: "10px 14px" }}>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "13px", color: "#1a1a2e", marginBottom: "8px" }}>
              PG Application form
            </div>
            <div style={{ display: "flex", gap: "24px", marginBottom: "8px" }}>
              <div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "9px", color: "#999" }}>Deadline Date</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#333", fontWeight: 600 }}>10/07/2025 11:59 PM</div>
              </div>
              <div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "9px", color: "#999" }}>Application No.</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#333" }}>-</div>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "9px", color: "#999" }}>Action</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#2563eb", fontWeight: 600 }}>Continue Application →</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Feature sections ───────────────────────────────────────────────────────────
function FeatureSections() {
  const [activeSlide, setActiveSlide] = useState(2); // 0-indexed, 2 = active (3rd dot)

  return (
    <div style={{ background: "white" }}>
      {/* Section 1: Text left, mockup right */}
      <section style={{
        padding: "80px 80px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        gap: "60px", maxWidth: "1200px", margin: "0 auto"
      }}>
        <div style={{ flex: 1, maxWidth: "440px" }}>
          <h2 style={{
            fontFamily: "'DM Sans', sans-serif", fontWeight: 800,
            fontSize: "clamp(22px, 2.5vw, 34px)", color: "#1a1a2e",
            lineHeight: 1.25, margin: "0 0 20px"
          }}>
            Empower your students with an intuitive enrollment dashboard
          </h2>
          <p style={{
            fontFamily: "'DM Sans', sans-serif", fontSize: "15px",
            color: "#6b7280", lineHeight: 1.8, margin: 0
          }}>
            From the moment students log in, they're greeted with a personalized welcome
            and guided through the entire application process. The step-by-step view
            provides a clear roadmap, from submitting forms to verifying documents, making
            payments, and booking interviews. This intuitive design helps students
            understand what's next and eliminates confusion, empowering them to complete
            their applications with confidence.
          </p>
        </div>

        <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
          <EnrollmentDashboardMockup />
        </div>
      </section>

      {/* Carousel dots */}
      <div style={{ display: "flex", justifyContent: "center", gap: "8px", paddingBottom: "60px" }}>
        {[0, 1, 2].map(i => (
          <button
            key={i}
            onClick={() => setActiveSlide(i)}
            style={{
              width: i === activeSlide ? "24px" : "10px",
              height: "10px",
              borderRadius: "5px",
              background: i === activeSlide ? "#2563eb" : "#d1d5db",
              border: "none", cursor: "pointer",
              transition: "all 0.3s ease", padding: 0
            }}
          />
        ))}
      </div>

      {/* Section 2: Mockup left, text right */}
      <section style={{
        padding: "60px 80px 80px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        gap: "60px", maxWidth: "1200px", margin: "0 auto"
      }}>
        <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
          <FlexNavMockup />
        </div>

        <div style={{ flex: 1, maxWidth: "440px" }}>
          <h2 style={{
            fontFamily: "'DM Sans', sans-serif", fontWeight: 800,
            fontSize: "clamp(22px, 2.5vw, 34px)", color: "#1a1a2e",
            lineHeight: 1.25, margin: "0 0 20px"
          }}>
            Flexible navigation for easy access to key resources
          </h2>
          <p style={{
            fontFamily: "'DM Sans', sans-serif", fontSize: "15px",
            color: "#6b7280", lineHeight: 1.8, margin: 0
          }}>
            Shape the student portal to prioritize the information and resources that matter
            most to your institution. Whether you're highlighting placement opportunities,
            student welfare, or key deadlines, flexible navigation and customizable top and
            bottom banners ensure that important content is front and center. Students can
            easily find the resources they need, enhancing their experience and ensuring
            that they never overlook critical information.
          </p>
        </div>
      </section>
    </div>
  );
}

function PaymentTrackingSection() {
  const fees = [
    { label: "Exam Fee" },
    { label: "Application Fee" },
    { label: "Hostel Fee" },
  ];

  return (
    <section style={{
      padding: "80px 80px",
      background: "white",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      gap: "60px", maxWidth: "1200px", margin: "0 auto"
    }}>
      {/* Left: text */}
      <div style={{ flex: 1, maxWidth: "400px" }}>
        <h2 style={{
          fontFamily: "'DM Sans', sans-serif", fontWeight: 800,
          fontSize: "clamp(22px, 2.5vw, 32px)", color: "#1a1a2e",
          lineHeight: 1.25, margin: "0 0 18px"
        }}>
          Hassle-free payment tracking
        </h2>
        <p style={{
          fontFamily: "'DM Sans', sans-serif", fontSize: "15px",
          color: "#6b7280", lineHeight: 1.8, margin: "0 0 24px"
        }}>
          Give your candidates full control over their payment journey with a clear, easy-to-use
          payment tracking system. Students can access and review their entire payment history,
          download receipts whenever needed, and stay informed on their payment status throughout
          the process. This seamless integration ensures that payments are just another easy step
          in their overall enrollment process, providing transparency and peace of mind.
        </p>
        <a href={LINKS.LEARN_MORE_PAYMENT} target="_blank" rel="noopener noreferrer" style={{
          fontFamily: "'DM Sans', sans-serif", fontSize: "15px", fontWeight: 500,
          color: "#2563eb", textDecoration: "none", display: "flex", alignItems: "center", gap: "4px"
        }}>
          Learn more about hassle-free Payment Management →
        </a>
      </div>

      {/* Right: Payment History mockup */}
      <div style={{ flex: 1, maxWidth: "560px" }}>
        <h3 style={{
          fontFamily: "'DM Sans', sans-serif", fontWeight: 700,
          fontSize: "22px", color: "#1a1a2e", margin: "0 0 20px"
        }}>
          Payment History
        </h3>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {fees.map(({ label }) => (
            <div key={label} style={{
              background: "white",
              border: "1px solid #e8edf2",
              borderRadius: "12px",
              padding: "18px 20px",
              display: "flex", flexDirection: "column", gap: "10px",
              boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
              borderLeft: "4px solid #3b82f6",
              position: "relative", overflow: "hidden"
            }}>
              {/* Top row */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{
                  fontFamily: "'DM Sans', sans-serif", fontWeight: 700,
                  fontSize: "16px", color: "#1a1a2e"
                }}>{label}</span>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{
                    background: "#22c55e", color: "white",
                    borderRadius: "6px", padding: "4px 14px",
                    fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "13px"
                  }}>Paid</span>
                  <button style={{
                    background: "#ef4444", color: "white", border: "none",
                    borderRadius: "6px", padding: "4px 14px", cursor: "pointer",
                    fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "13px",
                    display: "flex", alignItems: "center", gap: "6px"
                  }}>
                    Download receipt
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                      <polyline points="7 10 12 15 17 10"/>
                      <line x1="12" y1="15" x2="12" y2="3"/>
                    </svg>
                  </button>
                </div>
              </div>

              {/* Skeleton lines */}
              <div style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
                <div style={{ height: "8px", background: "#e5e7eb", borderRadius: "4px", width: "55%" }} />
                <div style={{ height: "8px", background: "#e5e7eb", borderRadius: "4px", width: "75%" }} />
                <div style={{ height: "8px", background: "#e5e7eb", borderRadius: "4px", width: "65%" }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function QueryManagementSection() {
  return (
    <section style={{
      padding: "60px 80px 80px",
      background: "white",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      gap: "60px", maxWidth: "1200px", margin: "0 auto"
    }}>
      {/* Left: Query mockup */}
      <div style={{ flex: 1, maxWidth: "560px", position: "relative" }}>
        <div style={{
          borderRadius: "14px", overflow: "hidden",
          border: "2px solid #d1d9e6",
          boxShadow: "0 16px 48px rgba(0,0,0,0.12)",
          background: "white",
        }}>
          {/* Top chrome */}
          <div style={{
            background: "#f3f4f6", borderBottom: "1px solid #e5e7eb",
            padding: "8px 14px", display: "flex", alignItems: "center", justifyContent: "space-between"
          }}>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#888", fontWeight: 600 }}>ABC University Logo</span>
            <div>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 700, color: "#1a1a2e" }}>Dashboard</span>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px", color: "#888", marginLeft: "8px" }}>Welcome Thanvi</span>
            </div>
            <div style={{ width: "20px" }} />
          </div>

          {/* Body */}
          <div style={{ display: "flex", height: "360px" }}>
            {/* Sidebar */}
            <div style={{ width: "140px", borderRight: "1px solid #e8edf2", padding: "10px 0", flexShrink: 0 }}>
              {["Dashboard","All Application Form(s)","My Payments","My Queries","My Communication","Admissions","Life at ABC"].map((item, i) => (
                <div key={item} style={{
                  padding: "8px 14px",
                  fontFamily: "'DM Sans', sans-serif", fontSize: "11px",
                  color: i === 0 ? "#f59e0b" : "#555",
                  fontWeight: i === 0 ? 700 : 400,
                  borderLeft: i === 0 ? "3px solid #f59e0b" : "3px solid transparent",
                  background: i === 0 ? "#fffbf0" : "transparent",
                }}>{item}</div>
              ))}
              <div style={{ position: "absolute", bottom: "12px", left: "12px" }}>
                <MerittoLogo />
              </div>
            </div>

            {/* Main: Query form */}
            <div style={{ flex: 1, padding: "16px", overflow: "auto" }}>
              {/* Modal header */}
              <div style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                marginBottom: "14px"
              }}>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "14px", color: "#1a1a2e" }}>
                  Ask your Query
                </span>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{
                    background: "#f59e0b", color: "white", borderRadius: "12px",
                    padding: "2px 10px", fontSize: "10px", fontFamily: "'DM Sans', sans-serif", fontWeight: 600,
                    display: "flex", alignItems: "center", gap: "4px"
                  }}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                    My Queries
                  </span>
                  <span style={{ cursor: "pointer", color: "#999", fontSize: "14px" }}>✕</span>
                </div>
              </div>

              {/* Form fields */}
              {[
                { label: "Name *", value: "Thanvi reddy Mitta", half: true },
                { label: "Query Category*", value: "Select Query Category", half: true, dropdown: true },
              ].reduce((rows, _, i, arr) => {
                if (i % 2 === 0) rows.push(arr.slice(i, i + 2));
                return rows;
              }, []).map((row, ri) => (
                <div key={ri} style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
                  {row.map(field => (
                    <div key={field.label} style={{ flex: 1 }}>
                      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px", color: "#555", marginBottom: "3px", fontWeight: 500 }}>{field.label}</div>
                      <div style={{
                        border: "1px solid #d1d5db", borderRadius: "6px", padding: "6px 10px",
                        fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: field.dropdown ? "#999" : "#333",
                        display: "flex", justifyContent: "space-between", alignItems: "center"
                      }}>
                        {field.value}
                        {field.dropdown && <span style={{ color: "#999", fontSize: "10px" }}>▾</span>}
                      </div>
                    </div>
                  ))}
                </div>
              ))}

              <div style={{ marginBottom: "10px" }}>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px", color: "#555", marginBottom: "3px", fontWeight: 500 }}>Select Form *</div>
                <div style={{
                  border: "1px solid #d1d5db", borderRadius: "6px", padding: "6px 10px",
                  fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#333",
                  display: "flex", justifyContent: "space-between"
                }}>
                  Dual Degree with ASU Application Form <span style={{ color: "#999" }}>▾</span>
                </div>
              </div>

              <div style={{ marginBottom: "10px" }}>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px", color: "#555", marginBottom: "3px", fontWeight: 500 }}>Query's Description *</div>
                <div style={{
                  border: "1px solid #d1d5db", borderRadius: "6px", padding: "8px 10px", height: "52px",
                  fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#bbb"
                }}>Ask your query.</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "9px", color: "#999", marginTop: "3px" }}>Total characters count: 0/500</div>
              </div>

              {/* Upload */}
              <div style={{
                border: "1px solid #d1d5db", borderRadius: "6px", padding: "6px 10px",
                display: "flex", justifyContent: "space-between", alignItems: "center",
                marginBottom: "4px"
              }}>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px", color: "#bbb" }}>Upload Attachment (if any)</span>
                <span style={{
                  background: "#6b7280", color: "white", borderRadius: "4px", padding: "2px 8px",
                  fontFamily: "'DM Sans', sans-serif", fontSize: "10px", display: "flex", alignItems: "center", gap: "3px"
                }}>
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                  Browse..
                </span>
              </div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "9px", color: "#999", marginBottom: "10px" }}>
                Maximum size: 2MB. Formats allowed: PDF, DOC, JPG, PNG, JPEG1
              </div>

              {/* Captcha row */}
              <div style={{ display: "flex", gap: "8px", alignItems: "center", marginBottom: "12px" }}>
                <div style={{
                  border: "1px solid #d1d5db", borderRadius: "6px", padding: "5px 10px",
                  background: "#f9fafb", fontFamily: "monospace", fontSize: "12px",
                  color: "#555", letterSpacing: "2px", fontWeight: 600
                }}>
                  <span style={{ color: "#e53e3e" }}>0</span>
                  <span style={{ color: "#2563eb" }}>8</span>
                  <span style={{ color: "#22c55e" }}>a</span>595 a
                </div>
                <div style={{
                  flex: 1, border: "1px solid #d1d5db", borderRadius: "6px", padding: "5px 10px",
                  fontFamily: "'DM Sans', sans-serif", fontSize: "10px", color: "#bbb"
                }}>Enter text as Shown</div>
              </div>

              {/* Submit */}
              <div style={{ textAlign: "center" }}>
                <button style={{
                  background: "#f59e0b", color: "white", border: "none",
                  borderRadius: "6px", padding: "8px 40px", cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "13px"
                }}>Submit</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right: text */}
      <div style={{ flex: 1, maxWidth: "440px" }}>
        <h2 style={{
          fontFamily: "'DM Sans', sans-serif", fontWeight: 800,
          fontSize: "clamp(22px, 2.5vw, 32px)", color: "#1a1a2e",
          lineHeight: 1.25, margin: "0 0 18px"
        }}>
          Quick and easy query management
        </h2>
        <p style={{
          fontFamily: "'DM Sans', sans-serif", fontSize: "15px",
          color: "#6b7280", lineHeight: 1.8, margin: "0 0 24px"
        }}>
          Keep students confident and engaged with a smart query management system
          that lets them log issues, track responses, and take further actions—all in real-time.
          As soon as students submit a query, they'll receive updates, keeping them informed of
          your responses and next steps. This system provides a smooth, transparent resolution
          process that reduces uncertainty and strengthens communication between students and
          your team.
        </p>
        <a href={LINKS.LEARN_MORE_QUERY} target="_blank" rel="noopener noreferrer" style={{
          fontFamily: "'DM Sans', sans-serif", fontSize: "15px", fontWeight: 500,
          color: "#2563eb", textDecoration: "none"
        }}>
          Learn more about Query Management System →
        </a>
      </div>
    </section>
  );
}

function PostApplicationSection() {
  const flowItems = [
    { icon: "👥", label: "GD/PI Slot Booking" },
    { icon: "🎥", label: "Video Interviews and Panel Assignment" },
    { icon: "💳", label: "Token Fees/ Installment Payment" },
    { icon: "📋", label: "Generate Merit/Rank List and Place Offer" },
    { icon: "👤", label: "Fee Refund Manager" },
    { icon: "⚙️", label: "Integration with ERP" },
  ];

  return (
    <section style={{
      padding: "60px 80px 80px",
      background: "white",
      maxWidth: "1200px", margin: "0 auto"
    }}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: "60px" }}>
        {/* Left: text */}
        <div style={{ flex: 1, maxWidth: "400px", paddingTop: "20px" }}>
          <h2 style={{
            fontFamily: "'DM Sans', sans-serif", fontWeight: 800,
            fontSize: "clamp(22px, 2.5vw, 32px)", color: "#1a1a2e",
            lineHeight: 1.25, margin: "0 0 18px"
          }}>
            Smooth post-application experience
          </h2>
          <p style={{
            fontFamily: "'DM Sans', sans-serif", fontSize: "15px",
            color: "#6b7280", lineHeight: 1.8, margin: "0 0 16px"
          }}>
            After submitting their application, your candidates can manage everything from
            exam slot bookings to interview scheduling, all in one place. They can download
            their acknowledgment letters, book interview slots, and attend virtual rounds—all
            with a single click. By simplifying the post-application phase, your students
            remain engaged and empowered, handling the final steps without confusion.
          </p>
          <a href="#" style={{
            fontFamily: "'DM Sans', sans-serif", fontSize: "15px", fontWeight: 500,
            color: "#2563eb", textDecoration: "none"
          }}>
            Learn more about Post-Application Automation →
          </a>
        </div>

        {/* Right: flow diagram */}
        <div style={{ flex: 1, maxWidth: "560px" }}>
          {/* Student + profile card row */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "24px" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
              <div style={{
                width: "72px", height: "72px", borderRadius: "50%",
                background: "linear-gradient(135deg, #34d399, #059669)",
                display: "flex", alignItems: "center", justifyContent: "center",
                border: "3px solid #d1fae5"
              }}>
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                  <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
                </svg>
              </div>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", fontWeight: 600, color: "#555" }}>Student 1</span>
            </div>

            <svg width="36" height="16" viewBox="0 0 36 16">
              <line x1="0" y1="8" x2="28" y2="8" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 3"/>
              <polyline points="24,3 32,8 24,13" stroke="#94a3b8" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>

            <div style={{
              background: "white", border: "1px solid #e8edf2", borderRadius: "12px",
              padding: "12px 16px", boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
            }}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", fontWeight: 700, color: "#1a1a2e", marginBottom: "3px" }}>Name: Janvi Sharma</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#555", marginBottom: "2px" }}>Course: MBA</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#555", marginBottom: "6px" }}>Status: Final Test</div>
              <div style={{ display: "flex", gap: "2px" }}>
                {[1,2,3].map(i => (
                  <svg key={i} width="13" height="13" viewBox="0 0 24 24" fill="#f59e0b">
                    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
                  </svg>
                ))}
              </div>
            </div>

            <svg width="36" height="16" viewBox="0 0 36 16">
              <line x1="0" y1="8" x2="28" y2="8" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 3"/>
              <polyline points="24,3 32,8 24,13" stroke="#94a3b8" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>

            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#6b7280", fontWeight: 500 }}>
              Profile Based<br/>Shortlisted
            </div>
          </div>

          {/* Grid of flow action cards */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            {flowItems.map(({ icon, label }, i) => (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: "0" }}>
                {/* dashed connector on left for right-column items */}
                {i % 2 === 1 && (
                  <svg width="20" height="16" viewBox="0 0 20 16" style={{ flexShrink: 0 }}>
                    <line x1="0" y1="8" x2="16" y2="8" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 2"/>
                    <polyline points="12,4 18,8 12,12" stroke="#94a3b8" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
                <div style={{
                  background: "white", border: "1px solid #e8edf2",
                  borderRadius: "10px", padding: "10px 12px",
                  display: "flex", alignItems: "center", gap: "10px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.06)", flex: 1
                }}>
                  <div style={{
                    width: "36px", height: "36px", borderRadius: "8px",
                    background: "linear-gradient(135deg, #14b8a6, #0d9488)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "16px", flexShrink: 0
                  }}>{icon}</div>
                  <span style={{
                    fontFamily: "'DM Sans', sans-serif", fontSize: "11px",
                    fontWeight: 600, color: "#1a1a2e", lineHeight: 1.3
                  }}>{label}</span>
                </div>
                {/* vertical connector below */}
              </div>
            ))}
          </div>

          {/* Vertical dashed connectors between rows */}
          <div style={{
            display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 12px",
            marginTop: "-8px", pointerEvents: "none"
          }}>
            {[0,1].map(col => (
              <div key={col} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                {[0,1].map(row => (
                  <svg key={row} width="2" height="12" viewBox="0 0 2 12" style={{ display: "block" }}>
                    <line x1="1" y1="0" x2="1" y2="12" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 2"/>
                  </svg>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CommunicationHubSection() {
  const messages = [
    { date: "21 Sep 2022", time: "03:51 PM", type: "email", color: "#ef4444", bg: "#fef2f2", text: "Email having subject line :", link: "Course Fees Pending" },
    { date: "21 Sep 2022", time: "03:50 PM", type: "whatsapp", color: "#22c55e", bg: "#f0fdf4", text: "Whatsapp message received :", link: "View message" },
    { date: "21 Sep 2022", time: "03:50 PM", type: "sms", color: "#3b82f6", bg: "#eff6ff", text: "SMS received :", link: "View message" },
    { date: "19 Sep 2022", time: "06:05 PM", type: "email", color: "#f97316", bg: "#fff7ed", text: "Email having subject line :", link: "Account Details with Demo University" },
  ];

  const icons = {
    email: (color) => (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="M2 7l10 7 10-7"/>
      </svg>
    ),
    whatsapp: () => (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="#22c55e">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
        <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.978-1.413A9.953 9.953 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" fill="#22c55e"/>
      </svg>
    ),
    sms: () => (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2.5">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
    ),
  };

  return (
    <section style={{
      padding: "60px 80px 80px",
      background: "white",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      gap: "60px", maxWidth: "1200px", margin: "0 auto"
    }}>
      {/* Left: Communication mockup */}
      <div style={{ flex: 1, maxWidth: "520px" }}>
        <div style={{
          background: "white", border: "1px solid #e8edf2",
          borderRadius: "16px", padding: "28px 24px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.08)"
        }}>
          <h3 style={{
            fontFamily: "'DM Sans', sans-serif", fontWeight: 700,
            fontSize: "18px", color: "#1a1a2e", margin: "0 0 24px"
          }}>My Communication</h3>

          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {messages.map((msg, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: "14px",
                padding: "14px 0",
                borderBottom: i < messages.length - 1 ? "1px solid #f1f5f9" : "none"
              }}>
                {/* Date/time */}
                <div style={{ width: "80px", flexShrink: 0 }}>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#374151", fontWeight: 600 }}>{msg.date}</div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px", color: "#9ca3af" }}>{msg.time}</div>
                </div>

                {/* Icon circle */}
                <div style={{
                  width: "32px", height: "32px", borderRadius: "50%",
                  background: msg.bg, border: `2px solid ${msg.color}20`,
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0
                }}>
                  {icons[msg.type]?.(msg.color)}
                </div>

                {/* Message text */}
                <div style={{
                  flex: 1, background: "#f8fafc", borderRadius: "8px",
                  padding: "8px 12px",
                  fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "#374151"
                }}>
                  {msg.text}{" "}
                  <a href="#" style={{ color: "#2563eb", textDecoration: "none", fontWeight: 500 }}>
                    {msg.link}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right: text */}
      <div style={{ flex: 1, maxWidth: "440px" }}>
        <h2 style={{
          fontFamily: "'DM Sans', sans-serif", fontWeight: 800,
          fontSize: "clamp(22px, 2.5vw, 32px)", color: "#1a1a2e",
          lineHeight: 1.25, margin: "0 0 18px"
        }}>
          All-in-one communication hub
        </h2>
        <p style={{
          fontFamily: "'DM Sans', sans-serif", fontSize: "15px",
          color: "#6b7280", lineHeight: 1.8, margin: 0
        }}>
          Ensure no important message gets lost with a centralized communication hub
          that consolidates all email, SMS,{" "}
          <a href="#" style={{ color: "#2563eb", textDecoration: "none" }}>WhatsApp</a>{" "}
          messages, and more. Every touchpoint with your candidates is stored in one place,
          making it easy for them to retrieve important communications whenever they need them.
          This reduces the risk of missing critical information due to spam filters or
          connectivity issues, helping students stay connected throughout their journey.
        </p>
      </div>
    </section>
  );
}

function VideoSection() {
  const [playing, setPlaying] = useState(false);

  return (
    <section style={{
      padding: "80px 80px",
      background: "white", textAlign: "center",
      maxWidth: "1200px", margin: "0 auto"
    }}>
      <h2 style={{
        fontFamily: "'DM Sans', sans-serif", fontWeight: 800,
        fontSize: "clamp(20px, 2.5vw, 30px)", color: "#1a1a2e",
        margin: "0 0 12px", lineHeight: 1.3
      }}>
        Still unsure about how Meritto's Student Admission Portal works?
      </h2>
      <p style={{
        fontFamily: "'DM Sans', sans-serif", fontSize: "16px",
        color: "#6b7280", margin: "0 0 32px"
      }}>
        Then watch this quick video to find out more, in just a few minutes.
      </p>

      {/* Video player */}
      <div style={{
        position: "relative", borderRadius: "12px", overflow: "hidden",
        background: "#111", maxWidth: "840px", margin: "0 auto",
        boxShadow: "0 24px 64px rgba(0,0,0,0.22)", cursor: "pointer"
      }} onClick={() => setPlaying(p => !p)}>

        {/* Thumbnail / content */}
        <div style={{
          background: "#0e0e0e",
          aspectRatio: "16/9",
          display: "flex", alignItems: "stretch",
          position: "relative", overflow: "hidden"
        }}>
          {/* Left content */}
          <div style={{
            flex: 1, padding: "40px 48px",
            display: "flex", flexDirection: "column", justifyContent: "center",
            zIndex: 2, position: "relative"
          }}>
            {/* Logo */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "32px" }}>
              <svg width="28" height="24" viewBox="0 0 32 28" fill="none">
                <rect x="0" y="10" width="8" height="18" rx="2" fill="#E8423F" />
                <rect x="10" y="5" width="8" height="23" rx="2" fill="#F5A623" />
                <rect x="20" y="0" width="8" height="28" rx="2" fill="#4A90D9" />
              </svg>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "20px", color: "white", letterSpacing: "-0.3px" }}>
                meritto
              </span>
            </div>

            {/* Heading */}
            <div style={{
              fontFamily: "'DM Sans', sans-serif", fontWeight: 800,
              fontSize: "clamp(28px, 4vw, 48px)", color: "#f59e0b",
              lineHeight: 1.1, marginBottom: "16px"
            }}>
              Student<br />Admission Portal
            </div>
            {/* Underline */}
            <div style={{ width: "200px", height: "3px", background: "#f59e0b", marginBottom: "20px" }} />

            {/* Tagline */}
            <div style={{
              fontFamily: "'DM Sans', sans-serif", fontSize: "18px",
              color: "white", fontWeight: 400, letterSpacing: "0.2px"
            }}>
              Your Story. Your Portal. Your Control.
            </div>
          </div>

          {/* Right: person silhouette placeholder */}
          <div style={{
            width: "38%", flexShrink: 0, position: "relative",
            background: "linear-gradient(180deg, #1a1a1a 0%, #0e0e0e 100%)"
          }}>
            {/* Stylised person shape */}
            <svg viewBox="0 0 200 380" width="100%" height="100%" preserveAspectRatio="xMidYMax meet" style={{ position: "absolute", bottom: 0 }}>
              {/* Head */}
              <ellipse cx="100" cy="80" rx="45" ry="52" fill="#c8956c" />
              {/* Hair */}
              <ellipse cx="100" cy="58" rx="48" ry="36" fill="#5c3317" />
              <ellipse cx="68" cy="90" rx="18" ry="40" fill="#5c3317" />
              <ellipse cx="132" cy="90" rx="18" ry="40" fill="#5c3317" />
              {/* Neck */}
              <rect x="88" y="128" width="24" height="20" fill="#c8956c" />
              {/* Body - green turtleneck */}
              <rect x="50" y="145" width="100" height="130" rx="8" fill="#4ade80" />
              {/* Collar */}
              <rect x="82" y="145" width="36" height="22" rx="4" fill="#22c55e" />
              {/* Arms crossed */}
              <rect x="30" y="160" width="48" height="28" rx="10" fill="#4ade80" />
              <rect x="122" y="160" width="48" height="28" rx="10" fill="#4ade80" />
              <rect x="50" y="178" width="100" height="22" rx="6" fill="#4ade80" />
              {/* Jeans */}
              <rect x="58" y="272" width="38" height="108" rx="6" fill="#6b8fc2" />
              <rect x="104" y="272" width="38" height="108" rx="6" fill="#6b8fc2" />
              <rect x="55" y="268" width="90" height="20" rx="4" fill="#4a7ab5" />
            </svg>
          </div>
        </div>

        {/* Video controls bar */}
        <div style={{
          background: "#1a1a1a", padding: "10px 16px",
          display: "flex", alignItems: "center", gap: "12px"
        }}>
          {/* Play button */}
          <button
            onClick={e => { e.stopPropagation(); setPlaying(p => !p); }}
            style={{
              background: "none", border: "none", cursor: "pointer",
              color: "white", display: "flex", alignItems: "center", padding: 0
            }}
          >
            {playing ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                <rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                <polygon points="5,3 19,12 5,21"/>
              </svg>
            )}
          </button>

          {/* Timestamp */}
          <div style={{
            background: "#333", borderRadius: "4px", padding: "2px 7px",
            fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "white", fontWeight: 500
          }}>01:26</div>

          {/* Progress bar */}
          <div style={{ flex: 1, height: "3px", background: "#444", borderRadius: "2px", position: "relative" }}>
            <div style={{ width: "0%", height: "100%", background: "#ef4444", borderRadius: "2px" }} />
          </div>

          {/* Volume + settings */}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <polygon points="11,5 6,9 2,9 2,15 6,15 11,19 11,5"/>
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
          </svg>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <circle cx="12" cy="12" r="3"/>
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14"/>
          </svg>
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      q: "How does AI improve the way student queries are handled in Meritto's Query Management System?",
      a: "Meritto's AI-powered Query Management System automatically categorizes, prioritizes, and routes student queries to the right team. It provides instant acknowledgments, suggests relevant answers based on past queries, and tracks resolution times — ensuring faster responses and improved student satisfaction."
    },
    {
      q: "What are the key features of Meritto's Student Admission Portal?",
      a: "Meritto's Student Admission Portal offers a personalized dashboard, step-by-step application tracking, integrated payment management, query management, multi-channel communication hub, post-application workflow (GD/PI, interviews), and seamless ERP integration — all on one platform."
    },
    {
      q: "Can Meritto's Student Admission Portal integrate with learning management systems, payment gateways, and marketing tools?",
      a: "Yes! Meritto integrates with leading LMS platforms, multiple payment gateways, CRM tools, and marketing automation platforms. This ensures a seamless data flow across your institution's tech stack without manual intervention."
    },
    {
      q: "Does Meritto's AI engine helps in improving candidate satisfaction?",
      a: "Absolutely. Meritto's AI engine personalizes the student journey, sends timely nudges, predicts drop-off risk, and helps admissions teams proactively engage with students — resulting in higher completion rates and improved candidate satisfaction scores."
    },
  ];

  return (
    <section style={{ background: "#eef4fb", padding: "80px 80px" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <h2 style={{
          fontFamily: "'DM Sans', sans-serif", fontWeight: 800,
          fontSize: "clamp(22px, 2.5vw, 32px)", color: "#1a1a2e",
          textAlign: "center", margin: "0 0 10px"
        }}>
          Frequently Asked Questions
        </h2>
        <p style={{
          fontFamily: "'DM Sans', sans-serif", fontSize: "15px",
          color: "#6b7280", textAlign: "center", margin: "0 0 40px"
        }}>
          Get answers to frequently asked questions about Meritto's Student Admission Portal.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
          {faqs.map((faq, i) => (
            <div key={i} style={{
              borderBottom: "1px solid #d1dce8",
              background: "white",
              borderRadius: i === 0 ? "10px 10px 0 0" : i === faqs.length - 1 ? "0 0 10px 10px" : "0",
            }}>
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                style={{
                  width: "100%", background: "none", border: "none", cursor: "pointer",
                  padding: "20px 24px",
                  display: "flex", alignItems: "flex-start", justifyContent: "space-between",
                  gap: "16px", textAlign: "left"
                }}
              >
                <div style={{ display: "flex", alignItems: "flex-start", gap: "12px", flex: 1 }}>
                  {/* Green checkbox icon */}
                  <div style={{
                    width: "22px", height: "22px", borderRadius: "4px",
                    background: "#22c55e", display: "flex", alignItems: "center",
                    justifyContent: "center", flexShrink: 0, marginTop: "1px"
                  }}>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <polyline points="2,6 5,9 10,3" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <span style={{
                    fontFamily: "'DM Sans', sans-serif", fontWeight: 500,
                    fontSize: "15px", color: "#1a1a2e", lineHeight: 1.5
                  }}>{faq.q}</span>
                </div>
                <span style={{
                  fontSize: "22px", color: "#6b7280", fontWeight: 300,
                  lineHeight: 1, flexShrink: 0, marginTop: "2px",
                  transform: openIndex === i ? "rotate(45deg)" : "rotate(0)",
                  transition: "transform 0.2s ease", display: "inline-block"
                }}>+</span>
              </button>

              {openIndex === i && (
                <div style={{
                  padding: "0 24px 20px 58px",
                  fontFamily: "'DM Sans', sans-serif", fontSize: "14px",
                  color: "#6b7280", lineHeight: 1.7
                }}>
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Still have questions */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "center",
          gap: "20px", marginTop: "40px"
        }}>
          <span style={{
            fontFamily: "'DM Sans', sans-serif", fontWeight: 700,
            fontSize: "18px", color: "#1a1a2e"
          }}>Still Have questions?</span>
          <button style={{
            background: "white", border: "1.5px solid #d1dce8",
            borderRadius: "8px", padding: "10px 24px", cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "15px",
            color: "#2563eb", display: "flex", alignItems: "center", gap: "6px",
            transition: "all 0.2s"
          }}
            onMouseEnter={e => { e.currentTarget.style.background = "#eff6ff"; e.currentTarget.style.borderColor = "#2563eb"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "white"; e.currentTarget.style.borderColor = "#d1dce8"; }}
          >
            Email Us <span style={{ fontSize: "16px" }}>›</span>
          </button>
        </div>
      </div>
    </section>
  );
}

function CTAFooter() {
  return (
    <section style={{
      background: "#0f1f3d",
      padding: "60px 80px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      gap: "40px"
    }}>
      <div>
        <h2 style={{
          fontFamily: "'DM Sans', sans-serif", fontWeight: 800,
          fontSize: "clamp(24px, 3vw, 38px)", color: "white",
          margin: "0 0 12px", lineHeight: 1.2
        }}>
          Ready to explore Student Admission Portal?
        </h2>
        <p style={{
          fontFamily: "'DM Sans', sans-serif", fontSize: "16px",
          color: "#94a3b8", margin: 0
        }}>
          Let us walk you through our <strong style={{ color: "#e2e8f0" }}>#Zabardast Student Portal</strong> and show what you can achieve with it.
        </p>
      </div>

      <button className="btn-primary" onClick={() => document.getElementById('demo-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' })}>
        Schedule a demo ›
      </button>
    </section>
  );
}

function SiteFooter() {
  const cols = [
    {
      title: "Product", items: [
        "Enrollment Cloud","Education CRM","Application Platform",
        "Payment Cloud","Echo","Niaa – The Education Chatbot",
        "Mobile App","Admission Management Software"
      ]
    },
    {
      title: "Industries", items: [
        "EdTech","Coaching & Training Institutes","K12 Schools",
        "Preschool & Play Schools","Online Degree Programmes",
        "Higher Education","Study Abroad Consultants"
      ]
    },
    {
      title: "Community", items: [
        "Academy by Meritto","Illuminate by Meritto","Insights by Meritto",
        "Founders Table","Videos","Quick Reads","Enrollmyics by Meritto",
        "Evolve by Meritto","Blog","Meritto AI Labs"
      ]
    },
    {
      title: "Company", items: [
        "About Us","Our Partners","Success Stories","Contact Us",
        "Career","Media Kit","Security & Compliance"
      ]
    },
  ];

  const socialIcons = {
    linkedin: <svg width="20" height="20" viewBox="0 0 24 24" fill="#555"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>,
    x: <svg width="20" height="20" viewBox="0 0 24 24" fill="#555"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.389 6.231H2.75l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>,
    facebook: <svg width="20" height="20" viewBox="0 0 24 24" fill="#555"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>,
    instagram: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="#555" stroke="none"/></svg>,
    youtube: <svg width="20" height="20" viewBox="0 0 24 24" fill="#555"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75,15.02 15.5,12 9.75,8.98 9.75,15.02" fill="white"/></svg>,
  };

  const businesses = ["meritto","collexo","uniapply"];

  return (
    <footer style={{ background: "#f8fafc", borderTop: "4px solid #0f1f3d" }}>
      {/* Main footer grid */}
      <div style={{
        padding: "56px 60px 40px",
        display: "grid",
        gridTemplateColumns: "260px 1fr 1fr 1fr 1fr",
        gap: "40px",
        maxWidth: "1400px", margin: "0 auto"
      }}>
        {/* Left: logo + contact + social + apps */}
        <div>
          <div style={{ marginBottom: "24px" }}>
            <MerittoLogo />
          </div>
          <div style={{ marginBottom: "6px" }}>
            <a href="tel:+917303393210" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "#374151", textDecoration: "none" }}>
              +91-7303393210
            </a>
          </div>
          <div style={{ marginBottom: "24px" }}>
            <a href="mailto:connect@meritto.com" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "#374151", textDecoration: "none" }}>
              connect@meritto.com
            </a>
          </div>

          {/* Social icons */}
          <div style={{ display: "flex", gap: "16px", marginBottom: "28px" }}>
            {Object.entries(socialIcons).map(([key, icon]) => (
              <a key={key} href="#" style={{ display: "flex", alignItems: "center", opacity: 0.7, transition: "opacity 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.opacity = "1"}
                onMouseLeave={e => e.currentTarget.style.opacity = "0.7"}
              >{icon}</a>
            ))}
          </div>

          {/* App store badges */}
          <div style={{ display: "flex", gap: "10px" }}>
            {/* Google Play */}
            <a href="#" style={{
              display: "flex", alignItems: "center", gap: "7px",
              border: "1.5px solid #374151", borderRadius: "8px",
              padding: "6px 12px", textDecoration: "none", background: "white"
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M3 3l18 9-18 9V3z" fill="#34d399"/>
                <path d="M3 3l9 9-9 9V3z" fill="#3b82f6" opacity="0.7"/>
                <path d="M3 12l9-9 9 9-9 9-9-9z" fill="#f59e0b" opacity="0.5"/>
              </svg>
              <div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "8px", color: "#555" }}>GET IT ON</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", fontWeight: 700, color: "#1a1a2e" }}>Google Play</div>
              </div>
            </a>
            {/* App Store */}
            <a href="#" style={{
              display: "flex", alignItems: "center", gap: "7px",
              border: "1.5px solid #374151", borderRadius: "8px",
              padding: "6px 12px", textDecoration: "none", background: "white"
            }}>
              <svg width="16" height="18" viewBox="0 0 24 24" fill="#1a1a2e">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              <div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "8px", color: "#555" }}>Download on the</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", fontWeight: 700, color: "#1a1a2e" }}>App Store</div>
              </div>
            </a>
          </div>
        </div>

        {/* Nav columns */}
        {cols.map(col => (
          <div key={col.title}>
            <div style={{
              fontFamily: "'DM Sans', sans-serif", fontWeight: 700,
              fontSize: "15px", color: "#1a1a2e", marginBottom: "18px",
              display: "flex", alignItems: "center", gap: "4px"
            }}>
              {col.title} <span style={{ color: "#6b7280" }}>→</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "11px" }}>
              {col.items.map(item => (
                <a key={item} href="#" style={{
                  fontFamily: "'DM Sans', sans-serif", fontSize: "13px",
                  color: "#4b5563", textDecoration: "none",
                  transition: "color 0.15s"
                }}
                  onMouseEnter={e => e.currentTarget.style.color = "#2563eb"}
                  onMouseLeave={e => e.currentTarget.style.color = "#4b5563"}
                >{item}</a>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: "1px solid #e5e7eb" }}>
        <div style={{
          padding: "20px 60px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          maxWidth: "1400px", margin: "0 auto"
        }}>
          {/* nopaperforms */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "6px" }}>
              <svg width="16" height="14" viewBox="0 0 32 28" fill="none">
                <rect x="0" y="10" width="8" height="18" rx="2" fill="#E8423F" />
                <rect x="10" y="5" width="8" height="23" rx="2" fill="#F5A623" />
              </svg>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "16px", color: "#1a1a2e" }}>
                nopaperforms
              </span>
            </div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "#9ca3af" }}>
              All Rights Reserved © 2026 NoPaperForms Solutions Limited
            </div>
          </div>

          {/* Our Businesses */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#9ca3af" }}>Our Businesses</span>
            {/* Meritto */}
            <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <svg width="14" height="12" viewBox="0 0 32 28" fill="none">
                <rect x="0" y="10" width="8" height="18" rx="2" fill="#E8423F"/>
                <rect x="10" y="5" width="8" height="23" rx="2" fill="#F5A623"/>
                <rect x="20" y="0" width="8" height="28" rx="2" fill="#4A90D9"/>
              </svg>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "13px", color: "#1a1a2e" }}>meritto</span>
            </div>
            {/* Collexo */}
            <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <div style={{ width: "14px", height: "14px", borderRadius: "50%", background: "#7c3aed" }} />
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "13px", color: "#7c3aed" }}>collexo</span>
            </div>
            {/* Uniapply */}
            <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <div style={{ width: "14px", height: "14px", borderRadius: "3px", background: "#2563eb" }} />
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "13px", color: "#2563eb" }}>uniapply</span>
            </div>
          </div>
        </div>

        {/* Legal links */}
        <div style={{
          borderTop: "1px solid #e5e7eb",
          padding: "14px 60px", textAlign: "center"
        }}>
          {["Privacy Policy", "Terms and Conditions", "Security & Compliance"].map((link, i) => (
            <span key={link}>
              <a href="#" style={{
                fontFamily: "'DM Sans', sans-serif", fontSize: "13px",
                color: "#6b7280", textDecoration: "none"
              }}
                onMouseEnter={e => e.currentTarget.style.color = "#2563eb"}
                onMouseLeave={e => e.currentTarget.style.color = "#6b7280"}
              >{link}</a>
              {i < 2 && <span style={{ color: "#d1d5db", margin: "0 10px" }}>|</span>}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default function Admission() {
  return (
    <div style={{ minHeight: "100vh", background: "white" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');
      `}</style>

      <Header />
      <HeroSection />
      <TransformSection />
      <DashboardShowcase />
      <FeatureSections />
      <PaymentTrackingSection />
      <QueryManagementSection />
      <PostApplicationSection />
      <CommunicationHubSection />
      <VideoSection />
      <FAQSection />
      <CTAFooter />
      <SiteFooter />

      {/* Chat bubble */}
      <div style={{
        position: "fixed", bottom: "24px", right: "24px",
        width: "52px", height: "52px", borderRadius: "50%",
        background: "#2563eb", display: "flex", alignItems: "center", justifyContent: "center",
        cursor: "pointer", boxShadow: "0 4px 16px rgba(37,99,235,0.4)", zIndex: 50
      }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      </div>
    </div>
  );
}
