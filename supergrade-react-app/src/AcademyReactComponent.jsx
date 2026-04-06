import React, { useState } from 'react';
import './AcademyReactComponent.css'; 

export default function AcademySection() {
  const [activeTab, setActiveTab] = useState('learn');

  // Exact same cards to be rendered natively as 11 distinct items
  const learnCards = [
    { title: "Inside UAE's push for global appeal this Fall 2025", img: "Images/Flyer 1.png" },
    { title: "Building trust and efficiency with AI in U.S. higher-ed this Fall", img: "Images/Flyer 2" },
    { title: "Driving Fall enrollments in Malaysia with AI & emerging tech programs", img: "Images/Flyer 3" },
    { title: "The Agentic AI masterclass for educational organizations", img: "Images/Flyer 4.png" }
  ];

  const earnCards = [
    { title: "Inside UAE's push for global appeal this Fall 2025", img: "Images/Flyer 5.png" },
    { title: "Building trust and efficiency with AI in U.S. higher-ed this Fall", img: "Images/Flyer 6.png" },
    { title: "Driving Fall enrollments in Malaysia with AI & emerging tech programs", img: "Images/Flyer 7.png" }
  ];

  const insightCards = [
    { title: "Inside UAE's push for global appeal this Fall 2025", img: "Images/Flyer 8.png" },
    { title: "Building trust and efficiency with AI in U.S. higher-ed this Fall", img: "Images/Flyer 9.png" },
    { title: "Driving Fall enrollments in Malaysia with AI & emerging tech programs", img: "Images/Flyer 10.png" },
    { title: "The Agentic AI masterclass for educational organizations", img: "Images/Flyer 11.png" }
  ];

  // Helper function to render cards.
  const renderCards = () => {
    let cardsToRender = learnCards;
    let offset = 0;
    
    if (activeTab === 'earn') {
      cardsToRender = earnCards;
      offset = 4;
    } else if (activeTab === 'insights') {
      cardsToRender = insightCards;
      offset = 7;
    }

    return cardsToRender.map((card, idx) => (
      <div className="col-12 col-md-6 col-lg-3" key={idx}>
        <div className="resource-card h-100 d-flex flex-column">
          <div className="resource-card-img">
            <img src={card.img} alt={`Flyer ${idx + 1 + offset}`} className="img-fluid w-100" />
          </div>
          <div className="resource-card-body d-flex flex-column flex-grow-1">
            <h3 className="resource-title">{card.title}</h3>
            <div className="resource-footer mt-auto d-flex justify-content-between align-items-end">
              <div className="status-wrap text-start">
                <span className="d-block status-label text-muted">Now</span>
                <span className="d-block status-value">Live</span>
              </div>
              <a href="#" className="btn btn-watch">Watch Here</a>
            </div>
          </div>
        </div>
      </div>
    ));
  };

  return (
    <>
    {/* Supergrad Navbar */}
    <nav className="navbar navbar-expand-lg bg-white shadow-sm sticky-top" style={{padding: '0.9rem 0'}}>
      <div className="container">
        <a className="navbar-brand fw-bold fs-4" href="#" style={{color: '#4f46e5'}}>Supergrad</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#sgNavbarReact">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="sgNavbarReact">
          <ul className="navbar-nav mx-auto gap-lg-2 fw-medium">
            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">Products</a>
              <ul className="dropdown-menu">
                <li><a className="dropdown-item" href="#">CRM</a></li>
                <li><a className="dropdown-item" href="#">Payments</a></li>
                <li><a className="dropdown-item" href="#">Analytics</a></li>
              </ul>
            </li>
            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">Solutions</a>
              <ul className="dropdown-menu">
                <li><a className="dropdown-item" href="#">For Schools</a></li>
                <li><a className="dropdown-item" href="#">For Colleges</a></li>
                <li><a className="dropdown-item" href="#">For Coaching</a></li>
              </ul>
            </li>
            <li className="nav-item"><a className="nav-link" href="#">Customers</a></li>
            <li className="nav-item"><a className="nav-link" href="#">Pricing</a></li>
            <li className="nav-item"><a className="nav-link" href="#">About</a></li>
          </ul>
          <a href="#" className="btn text-white px-4 py-2 fw-semibold" style={{backgroundColor: '#4f46e5', borderRadius: '8px'}}>Request Demo</a>
        </div>
      </div>
    </nav>

    <section className="academy-section d-flex align-items-center justify-content-center">
      <div className="container text-center">
        
        {/* Title */}
        <h1 className="academy-title mb-0">Academy</h1>
        <div className="by-text mt-1 d-flex align-items-center justify-content-center gap-1">
          <span className="text-muted">by</span>
          <span className="meritto-logo d-flex align-items-center">
            {/* SVG approximation of meritto icon */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="meritto-icon">
              <path d="M4 18L8 8L12 18M12 18L16 8L20 18" stroke="url(#merittoGradientReact)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              <defs>
                <linearGradient id="merittoGradientReact" x1="4" y1="8" x2="20" y2="18" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FF6A3D"/>
                  <stop offset="0.5" stopColor="#4CAF50"/>
                  <stop offset="1" stopColor="#2196F3"/>
                </linearGradient>
              </defs>
            </svg>
            <span className="brand">meritto</span>
          </span>
        </div>

        {/* Heading */}
        <h2 className="academy-heading">
          We are Empowering Growth <br />
          in <span className="highlight">more than just one way</span>
        </h2>

        {/* Subtext */}
        <p className="academy-subtext mx-auto mt-4">
          We love enabling those within the education community to reach their full potential,
          <br className="d-none d-md-block" /> and we're doing it with our hearts
        </p>

      </div>
    </section>

    {/* Content Section */}
    <section className="content-section py-5">
      <div className="container">
        <h2 className="content-title text-center mb-4">Everything you need to learn, lead, &amp; scale smarter</h2>

        {/* Tabs/Pills */}
        <div className="d-flex justify-content-center mb-5">
          <div className="nav-tabs-wrapper d-flex">
            <button 
              className={`nav-tab ${activeTab === 'learn' ? 'active' : ''}`}
              onClick={() => setActiveTab('learn')}
            >
              Learn &amp; meet experts
            </button>
            <button 
              className={`nav-tab ${activeTab === 'earn' ? 'active' : ''}`}
              onClick={() => setActiveTab('earn')}
            >
              Earn recognition
            </button>
            <button 
              className={`nav-tab ${activeTab === 'insights' ? 'active' : ''}`}
              onClick={() => setActiveTab('insights')}
            >
              Get latest insights
            </button>
          </div>
        </div>

        {/* Cards Row (Dynamically Rendered for Tabs) */}
        <div className="row g-4 justify-content-center">
          {renderCards()}
        </div>
      </div>
    </section>

    {/* Inside Section */}
    <section className="inside-section py-5">
      <div className="container text-center">
        <h2 className="inside-title mb-5">What’s inside the <span className="text-primary-dark">#AcademyByMeritto</span>?</h2>
        
        <div className="row justify-content-center g-4">
          <div className="col-6 col-md-4 col-lg-3">
            <div className="logo-card d-flex align-items-center justify-content-center">
              <img src="Images/insights.png" alt="insights by meritto" className="img-fluid logo-img" />
            </div>
          </div>
          <div className="col-6 col-md-4 col-lg-3">
            <div className="logo-card d-flex align-items-center justify-content-center">
              <img src="Images/illuminate.png" alt="illuminate by meritto" className="img-fluid logo-img" />
            </div>
          </div>
          <div className="col-6 col-md-4 col-lg-3">
            <div className="logo-card d-flex align-items-center justify-content-center">
              <img src="Images/evolve.png" alt="evolve by meritto" className="img-fluid logo-img" />
            </div>
          </div>
          <div className="col-6 col-md-4 col-lg-3">
            <div className="logo-card d-flex align-items-center justify-content-center">
              <img src="Images/enrollymics.png" alt="Badge" className="img-fluid logo-img" />
            </div>
          </div>
          <div className="col-6 col-md-4 col-lg-3">
            <div className="logo-card d-flex align-items-center justify-content-center">
              <img src="Images/education-circuit.png" alt="The Education Circuit" className="img-fluid logo-img" />
            </div>
          </div>
          <div className="col-6 col-md-4 col-lg-3">
            <div className="logo-card d-flex align-items-center justify-content-center">
              <img src="Images/meritto-ai-lab.png" alt="meritto AI Labs" className="img-fluid logo-img" />
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Insights Row Section */}
    <section className="insights-section py-5">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-6">
            <div className="insight-card h-100 d-flex flex-column overflow-hidden">
              <img src="Images/enrollment-index-2025.png" alt="Supergrad Enrollment Index" className="img-fluid w-100" />
              <div className="p-5 d-flex flex-column justify-content-between flex-grow-1">
                <div>
                  <h3 className="insight-title">Supergrad Enrollment Index 2025</h3>
                  <p className="insight-desc mt-3">The industry standard for understanding what drives enrollments across India</p>
                </div>
                <a href="#" className="insight-link fw-semibold mt-4">Read More &rarr;</a>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="insight-card h-100 d-flex flex-column overflow-hidden">
              <img src="Images/visa-velocity-banner.png" alt="The Visa Velocity Index" className="img-fluid w-100" />
              <div className="p-5 d-flex flex-column justify-content-between flex-grow-1">
                <div>
                  <h3 className="insight-title">The Visa Velocity Index</h3>
                  <p className="insight-desc mt-3">A guide for U.S. institutes to managing international enrollment risk</p>
                </div>
                <a href="#" className="insight-link fw-semibold mt-4">Read More &rarr;</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Evolve Banner Overlay Section */}
    <section className="evolve-banner-section position-relative mt-5">
      {/* The image background taking the top half */}
      <div className="w-100" style={{background: "url('Images/evolve-academy.png') center/cover no-repeat", height: "350px"}}></div>
      
      {/* The overlapping card */}
      <div className="container d-flex justify-content-center" style={{marginTop: "-120px", position: "relative", zIndex: 2, paddingBottom: "2rem"}}>
        <div className="bg-white p-5 text-center shadow-sm border" style={{maxWidth: "800px", width: "100%", borderRadius: "12px", boxShadow: "0 10px 40px rgba(0,0,0,0.08) !important"}}>
          <img src="Images/evolve.png" alt="evolve by meritto" className="mb-4 mt-2" style={{height: "65px", objectFit: "contain"}} />
          <p className="text-dark mb-4 px-md-4" style={{fontSize: "1.15rem", lineHeight: 1.6, color: "#333 !important"}}>This is a world of opportunities for you to interact, network, and connect with education leaders. Stay updated on the next upcoming chapter</p>
          <button className="btn text-white px-4 py-2 mb-2" style={{backgroundColor: "#3b82f6", borderRadius: "6px", fontWeight: 500}}>Learn More <span className="ms-1" style={{fontSize: "0.9em"}}>&gt;</span></button>
        </div>
      </div>
    </section>

    {/* Illuminate Slider Section */}
    <section className="illuminate-section py-5 my-5">
      <div className="container">
        <div className="row align-items-center">
          {/* Left Column: Content */}
          <div className="col-lg-5 pe-lg-5 mb-5 mb-lg-0 text-center text-lg-start">
            <img src="Images/illuminate.png" alt="illuminate by meritto" className="mb-4" style={{maxHeight: "80px"}} />
            <p className="fs-5 text-muted mb-4" style={{lineHeight: 1.6}}>Make it big and unlock your potential with these expertly curated webinars, delivered through our exclusive thought leadership hub</p>
            <button className="btn px-4 py-2 text-white shadow-sm" style={{backgroundColor: "#3b82f6", borderRadius: "6px", fontWeight: 500}}>Learn More <span className="ms-1" style={{fontSize: "0.9em"}}>&gt;</span></button>
          </div>
          
          {/* Right Column: Carousel */}
          <div className="col-lg-7">
            <div id="illuminateCarousel" className="carousel slide shadow" data-bs-ride="carousel" style={{border: "10px solid black"}}>
              {/* Indicators */}
              <div className="carousel-indicators" style={{bottom: "-50px"}}>
                <button type="button" data-bs-target="#illuminateCarousel" data-bs-slide-to="0" className="active bg-secondary" style={{width: "10px", height: "10px", borderRadius: "50%", margin: "0 4px"}}></button>
                <button type="button" data-bs-target="#illuminateCarousel" data-bs-slide-to="1" className="bg-secondary" style={{width: "10px", height: "10px", borderRadius: "50%", margin: "0 4px"}}></button>
                <button type="button" data-bs-target="#illuminateCarousel" data-bs-slide-to="2" className="bg-secondary" style={{width: "10px", height: "10px", borderRadius: "50%", margin: "0 4px"}}></button>
              </div>
              
              {/* Carousel inner */}
              <div className="carousel-inner">
                <div className="carousel-item active">
                  <img src="https://placehold.co/800x450/111/fff?text=Webinar+Grid+1" alt="Webinar 1" className="d-block w-100" />
                </div>
                <div className="carousel-item">
                  <img src="https://placehold.co/800x450/111/fff?text=Webinar+Grid+2" alt="Webinar 2" className="d-block w-100" />
                </div>
                <div className="carousel-item">
                  <img src="https://placehold.co/800x450/111/fff?text=Webinar+Grid+3" alt="Webinar 3" className="d-block w-100" />
                </div>
              </div>
              
              {/* Controls */}
              <button className="carousel-control-prev" type="button" data-bs-target="#illuminateCarousel" data-bs-slide="prev" style={{width: "30px", height: "50px", background: "rgba(100,100,100,0.6)", top: "50%", transform: "translateY(-50%)", opacity: 1}}>
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
              </button>
              <button className="carousel-control-next" type="button" data-bs-target="#illuminateCarousel" data-bs-slide="next" style={{width: "30px", height: "50px", background: "rgba(100,100,100,0.6)", top: "50%", transform: "translateY(-50%)", opacity: 1}}>
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Enrollymics (Certifications) Banner Section */}
    <section className="enrollymics-section position-relative mt-5">
      <div className="w-100" style={{background: "url('https://placehold.co/1920x350/c0c8d8/8090a8?text=LinkedIn+Posts+Grid') center/cover no-repeat", height: "350px", filter: "brightness(0.85)"}}></div>
      <div className="container d-flex justify-content-center" style={{marginTop: "-150px", position: "relative", zIndex: 2, paddingBottom: "2rem"}}>
        <div className="bg-white text-center" style={{maxWidth: "750px", width: "100%", borderRadius: "16px", padding: "3rem 2rem", boxShadow: "0 12px 40px rgba(0,0,0,0.12)"}}>
          <img src="Images/enrollymics.png" alt="Enrollymics" className="mb-4" style={{height: "100px", objectFit: "contain"}} />
          <p className="mb-4" style={{fontSize: "1.1rem", lineHeight: 1.7, color: "#222"}}>Show the whole world what you <strong>can do</strong>. Grow your credentials and your organization by <u style={{color: "#3b82f6"}}>earning</u> industry-recognized certifications and adding badges to your <u style={{color: "#3b82f6"}}>LinkedIn profile</u>.</p>
          <button className="btn text-white px-4 py-2" style={{backgroundColor: "#3b82f6", borderRadius: "6px", fontWeight: 500}}>Learn More <span className="ms-1">&gt;</span></button>
        </div>
      </div>
    </section>

    {/* Features Grid Section */}
    <section className="features-section py-5 bg-white">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-6 col-lg-3">
            <div className="feature-card p-4 h-100 border rounded-4 text-center d-flex flex-column align-items-center">
              <div className="feature-icon mb-3 fs-1 bg-light rounded-circle d-flex align-items-center justify-content-center" style={{width: 70, height: 70}}>🌍</div>
              <h4 className="feature-title">Evolve by Meritto</h4>
              <p className="feature-desc mt-2 text-muted fs-6 mb-4">This is a world of opportunities for you to interact, network, and connect with education leaders. Stay updated on the next upcoming chapter.</p>
              <a href="#" className="btn btn-outline-dark btn-sm mt-auto px-4 rounded-pill">Learn More</a>
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <div className="feature-card p-4 h-100 border rounded-4 text-center d-flex flex-column align-items-center">
              <div className="feature-icon mb-3 fs-1 bg-light rounded-circle d-flex align-items-center justify-content-center" style={{width: 70, height: 70}}>💡</div>
              <h4 className="feature-title">Illuminate by Meritto</h4>
              <p className="feature-desc mt-2 text-muted fs-6 mb-4">Make it big and unlock your potential with these expertly curated webinars, delivered through our exclusive thought leadership hub.</p>
              <a href="#" className="btn btn-outline-dark btn-sm mt-auto px-4 rounded-pill">Learn More</a>
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <div className="feature-card p-4 h-100 border rounded-4 text-center d-flex flex-column align-items-center">
              <div className="feature-icon mb-3 fs-1 bg-light rounded-circle d-flex align-items-center justify-content-center" style={{width: 70, height: 70}}>🎓</div>
              <h4 className="feature-title">Enrollymics by Meritto</h4>
              <p className="feature-desc mt-2 text-muted fs-6 mb-4">Show the whole world what you can do. Grow your credentials and your organization by earning industry-recognized certifications and badges.</p>
              <a href="#" className="btn btn-outline-dark btn-sm mt-auto px-4 rounded-pill">Learn More</a>
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <div className="feature-card p-4 h-100 border rounded-4 text-center d-flex flex-column align-items-center">
              <div className="feature-icon mb-3 fs-1 bg-light rounded-circle d-flex align-items-center justify-content-center" style={{width: 70, height: 70}}>🎙️</div>
              <h4 className="feature-title">Podcast</h4>
              <p className="feature-desc mt-2 text-muted fs-6 mb-4">With honest conversations, fresh perspectives, and bold ideas from the people driving that change, hear what the leaders in education have to say.</p>
              <a href="#" className="btn btn-outline-dark btn-sm mt-auto px-4 rounded-pill">Learn More</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Videos & AI Labs Section */}
    <section className="tools-section py-5">
      <div className="container">
        <div className="row g-4 align-items-center">
          <div className="col-md-6">
            <div className="p-5 rounded-4 h-100 d-flex flex-column align-items-start" style={{backgroundColor: '#f7f3ff'}}>
              <h3 className="fw-bold mb-3" style={{fontSize: 32}}>Videos</h3>
              <p className="text-muted mb-4 fs-5">This is your home to every question, confusion, and curiosity answered to enlighten and guide you.</p>
              <a href="#" className="btn btn-dark px-4 py-2 rounded-8 mt-auto">Learn More</a>
            </div>
          </div>
          <div className="col-md-6">
            <div className="p-5 rounded-4 h-100 d-flex flex-column align-items-start" style={{backgroundColor: '#fff4ea'}}>
              <h3 className="fw-bold mb-3" style={{fontSize: 32}}>Meritto AI Labs</h3>
              <p className="text-muted mb-4 fs-5">A little help goes a long way. Find free, ready-to-use AI tools that are quick, simple, and require no technical know-how.</p>
              <a href="#" className="btn btn-dark px-4 py-2 rounded-8 mt-auto">Learn More</a>
            </div>
          </div>
        </div>
        
        <div className="row mt-5 text-center px-lg-4">
          <div className="col-12 py-5 rounded-4 px-4" style={{background: 'linear-gradient(135deg, #111, #2b2b2b)', color: 'white'}}>
            <h2 className="fw-bold mb-4">Trusted by 1000+ education organizations globally</h2>
            <div className="d-flex flex-column flex-md-row justify-content-center gap-4 text-white-50">
              <div><span className="text-success me-2">✔</span> Tailored to your day-to-day challenges and wins</div>
              <div><span className="text-success me-2">✔</span> Always free, always evolving, learn at your pace</div>
              <div><span className="text-success me-2">✔</span> Take what you need, come back for the rest</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Footer */}
    <footer className="footer-section py-5 border-top bg-white">
      <div className="container">
        <div className="row text-center mb-5 pb-4 border-bottom">
          <h2 className="fw-bold" style={{letterSpacing: -1, fontSize: 36}}>The Academy you’ve always known.<br />The community you’ve always been part of.</h2>
          <p className="text-muted fs-5 mt-3">The next step? Just the right resource away.</p>
          <div className="d-flex justify-content-center gap-4 fw-bold mt-3">
            <a href="tel:+917303393210" className="text-decoration-none text-dark fs-5">📞 +91-7303393210</a>
            <a href="mailto:connect@meritto.com" className="text-decoration-none text-dark fs-5">✉️ connect@meritto.com</a>
          </div>
        </div>
        <div className="row text-start mt-2">
          <div className="col-6 col-md-3 mb-4">
            <h5 className="fw-bold mb-3 fs-6">Product</h5>
            <ul className="list-unstyled mb-0 d-flex flex-column gap-2 small text-muted">
              <li><a href="#" className="text-muted text-decoration-none hover-dark">Enrollment Cloud</a></li>
              <li><a href="#" className="text-muted text-decoration-none hover-dark">Education CRM</a></li>
              <li><a href="#" className="text-muted text-decoration-none hover-dark">Application Platform</a></li>
              <li><a href="#" className="text-muted text-decoration-none hover-dark">Payment Cloud</a></li>
              <li><a href="#" className="text-muted text-decoration-none hover-dark">Echo Chat</a></li>
            </ul>
          </div>
          <div className="col-6 col-md-3 mb-4">
            <h5 className="fw-bold mb-3 fs-6">Industries</h5>
            <ul className="list-unstyled mb-0 d-flex flex-column gap-2 small text-muted">
              <li><a href="#" className="text-muted text-decoration-none hover-dark">EdTech</a></li>
                <li><a href="#" className="text-muted text-decoration-none hover-dark">Coaching & Training</a></li>
              <li><a href="#" className="text-muted text-decoration-none hover-dark">K12 Schools</a></li>
              <li><a href="#" className="text-muted text-decoration-none hover-dark">Higher Education</a></li>
            </ul>
          </div>
          <div className="col-6 col-md-3 mb-4">
            <h5 className="fw-bold mb-3 fs-6">Community</h5>
            <ul className="list-unstyled mb-0 d-flex flex-column gap-2 small text-muted">
              <li><a href="#" className="text-muted text-decoration-none hover-dark">Academy by Meritto</a></li>
              <li><a href="#" className="text-muted text-decoration-none hover-dark">Illuminate</a></li>
              <li><a href="#" className="text-muted text-decoration-none hover-dark">Insights</a></li>
              <li><a href="#" className="text-muted text-decoration-none hover-dark">Podcast & Videos</a></li>
            </ul>
          </div>
          <div className="col-6 col-md-3 mb-4">
            <h5 className="fw-bold mb-3 fs-6">Company</h5>
            <ul className="list-unstyled mb-0 d-flex flex-column gap-2 small text-muted">
              <li><a href="#" className="text-muted text-decoration-none hover-dark">About Us</a></li>
              <li><a href="#" className="text-muted text-decoration-none hover-dark">Our Partners</a></li>
              <li><a href="#" className="text-muted text-decoration-none hover-dark">Career</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
}
