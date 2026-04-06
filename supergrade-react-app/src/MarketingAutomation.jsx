import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import logo from './Images/Supergrad.svg';  

export default function MarketingAutomation() {
  const [activeFlowTab, setActiveFlowTab] = useState(0);

  useEffect(() => {
    // You must include jQuery and OwlCarousel in your index.html OR import them globally here.
    // Example: window.jQuery = require('jquery'); etc...
    
    // Script initialization
    if (window.jQuery && window.jQuery.fn.owlCarousel) {
      window.jQuery('#slider_7776').owlCarousel({
        items : 1,
        smartSpeed : 200,
        autoplay : true,
        autoplayTimeout : 5000,
        autoplayHoverPause : true,
        fluidSpeed : 200,
        autoplaySpeed : 200,
        navSpeed : 200,
        dotsSpeed : 200,
        loop : true,
        nav : true,
        navText : ['<i className="fa-solid fa-angle-left"></i>','<i className="fa-solid fa-angle-right"></i>'],
        dots : true,
        responsiveRefreshRate : 200,
        slideBy : 1,
        mergeFit : true,
        autoHeight : false,
        mouseDrag : false,
        touchDrag : true
      });
      window.jQuery('#slider_7776').css('visibility', 'visible');
    }
  }, []);

  const toggleMega = (e) => {
    const btn = e.currentTarget;
    const panel = btn.nextElementSibling;
    if (panel) {
      panel.style.display = panel.style.display === 'flex' ? 'none' : 'flex';
      btn.classList.toggle('active');
      const caret = btn.querySelector('.sg-caret');
      if (caret) {
        caret.textContent = caret.textContent === 'v' ? '^' : 'v';
      }
    }
  };

  const showFlowTab = (index) => {
    setActiveFlowTab(index);
  };

  return (
    <div className="marketing-automation-container">
      <Header />




  <div id="content" className="site-content">
  <section id="primary" className="content-area">
  <main id="main" className="site-main" role="main">
  <article id="marketing-automation-post" className="post type-post status-publish hentry">
  <div className="entry-content">

  {/*  Breadcrumbs Area  */}
  <div className="marketing-bg">
    <div className="container py-3" style={{fontSize: '13px', color: '#6b7280', marginBottom: '20px'}}>
      <a href="#" className="text-dark text-decoration-none"><i className="fa fa-home"></i></a> &raquo;
      <a href="#" className="text-muted text-decoration-none">Education Crm</a> &raquo;
      <span className="text-muted">Marketing Automation For Educational Institutions</span>
    </div>

    {/*  Hero Section  */}
    <section className="marketing-hero">
      <div className="container">
        <div className="row align-items-center">
          {/*  Left Content  */}
          <div className="col-lg-6 mb-5 mb-lg-0 pe-lg-5">
            <h1 className="marketing-title">Personalize engagement<br />with Marketing Automation</h1>
            <p className="marketing-subtitle mt-4">
              Automate personalized, targeted marketing communication to prospective students to improve engagement,
              maximize ROI, and scale your enrollments.
            </p>          </div>
          {/*  Right Form  */}
          <div className="col-lg-6 d-flex justify-content-lg-end">
            <div className="marketing-form-card bg-white p-4 p-md-5 rounded-4 shadow-sm w-100" style={{maxWidth: '480px'}}>
              <h3 className="form-title mb-4 fw-bold">See Meritto's CRM in Action</h3>
              <form>
                <div className="mb-3">
                  <input type="text" className="form-control form-control-lg fs-6" placeholder="Name *" required />
                </div>
                <div className="mb-3">
                  <input type="email" className="form-control form-control-lg fs-6" placeholder="Email Address *" required />
                </div>
                <div className="mb-3 input-group">
                  <select className="form-select form-select-lg fs-6" style={{maxWidth: '90px', borderRight: 'none'}}>
                    <option>+91</option>
                    <option>+1</option>
                    <option>+44</option>
                  </select>
                  <input type="tel" className="form-control form-control-lg fs-6" placeholder="Mobile Number *" required />
                </div>
                <div className="mb-4">
                  <input type="text" className="form-control form-control-lg fs-6" placeholder="Organization Website *"
                    required />
                </div>
                <button type="submit"
                  className="btn btn-primary-marketing w-100 py-3 rounded-2 fw-semibold text-white fs-6 mt-2">Request a
                  Demo</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>

    <section className="section-spaces space-section">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-sm-12 col-md-10">
            <div className="text-sm-center">
              <h2 className="pb-4 pb-0 fs26 mt-3 border-danger position-relative mb-4">Create powerful automation flows &
                <br /> run your conversions on auto-pilot</h2>
              <p className="rs-div">Typically, educational organizations acquire leads from multiple sources. Due to limited
                resources, their nurturing efforts are limited to standardized bulk emails, SMSes, WhatsApp messages,
                and one-on-one calls. The lack of personalization and untimely response results in poor engagement,
                spamming, and broken customer experience, leading to a higher number of drop-offs. This in turn,
                severely impacts your marketing ROIs, degrades brand value, and limits enrollments in an admission
                cycle.</p>

              <p className="rs-div">Meritto Marketing Automation platform enables you to run your enrollment processes on
                auto-pilot mode! Customize powerful marketing workflows to nurture prospects with a personalized touch
                at their very own stage in the enrollment journey. Sync your interactive stage-specific communication
                templates (SMSes, emails, Push Notifications, and WhatsApp messages) with real-time updates in the lead
                stage and enhance your engagement. Build powerful marketing workflows and ensure that your prospects
                take the right action, add more personal touch by empowering your teams to intervene at the right time!
                What’s more? Intelligent nudges help you automate daily tasks by automatically nudging the parent’s to
                the next step, even while your team is on leave.</p>

            </div>
          </div>
        </div>
      </div>
    </section>




    <section className="section-spaces space-section pt-5 mt-3" id="flowchart-slider-replacement">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-sm-12 col-md-12 text-center">

            {/*  Custom Tabs  */}
            <style>{`
              .flow-tabs {
                display: flex;
                justify-content: center;
                gap: 20px;
                margin-bottom: 30px;
                border-bottom: 2px solid #eaeaea;
                padding-bottom: 0;
              }

              .flow-tab-btn {
                background: none;
                border: none;
                padding: 12px 20px;
                font-size: 16px;
                font-weight: 500;
                color: #666;
                cursor: pointer;
                position: relative;
                transition: color 0.3s;
              }

              .flow-tab-btn:hover {
                color: #0b4cd7;
              }

              .flow-tab-btn.active {
                color: #0b4cd7;
                font-weight: 600;
              }

              .flow-tab-btn.active::after {
                content: '';
                position: absolute;
                bottom: -2px;
                left: 0;
                right: 0;
                height: 3px;
                background-color: #0b4cd7;
                border-radius: 3px 3px 0 0;
              }

              .flow-tab-content {
                display: none;
                animation: fadeIn 0.4s ease-in-out;
              }

              .flow-tab-content.active {
                display: block;
              }

              @keyframes fadeIn {
                from {
                  opacity: 0;
                  transform: translateY(10px);
                }

                to {
                  opacity: 1;
                  transform: translateY(0);
                }
              }

              .flowchart-img {
                max-width: 100%;
                height: auto;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
                border-radius: 12px;
                margin-top: 10px;
              }
            `}</style>

            <div className="flow-tabs">
              <button className={`flow-tab-btn ${activeFlowTab === 0 ? 'active' : ''}`} onClick={() => showFlowTab(0)}>Higher Education</button>
              <button className={`flow-tab-btn ${activeFlowTab === 1 ? 'active' : ''}`} onClick={() => showFlowTab(1)}>EdTech</button>
              <button className={`flow-tab-btn ${activeFlowTab === 2 ? 'active' : ''}`} onClick={() => showFlowTab(2)}>Coaching</button>
              <button className={`flow-tab-btn ${activeFlowTab === 3 ? 'active' : ''}`} onClick={() => showFlowTab(3)}>K-12</button>
              <button className={`flow-tab-btn ${activeFlowTab === 4 ? 'active' : ''}`} onClick={() => showFlowTab(4)}>Online Degree Programme</button>
            </div>

            <div className={`flow-tab-content ${activeFlowTab === 0 ? 'active' : ''}`} id="flow-tab-0">
              <img className="flowchart-img" src="https://www.meritto.com/wp-content/uploads/2025/05/flow-1-2.png"
                alt="Higher Education Flow" />
            </div>
            <div className={`flow-tab-content ${activeFlowTab === 1 ? 'active' : ''}`} id="flow-tab-1">
              <img className="flowchart-img" src="https://www.meritto.com/wp-content/uploads/2025/05/edtechflow-1.png"
                alt="EdTech Flow" />
            </div>
            <div className={`flow-tab-content ${activeFlowTab === 2 ? 'active' : ''}`} id="flow-tab-2">
              <img className="flowchart-img" src="https://www.meritto.com/wp-content/uploads/2022/09/coachingflow.png"
                alt="Coaching Flow" />
            </div>
            <div className={`flow-tab-content ${activeFlowTab === 3 ? 'active' : ''}`} id="flow-tab-3">
              <img className="flowchart-img"
                src="https://www.meritto.com/wp-content/uploads/2025/05/Grow-your-Conversions-copy-1.png"
                alt="K-12 Flow" />
            </div>
            <div className={`flow-tab-content ${activeFlowTab === 4 ? 'active' : ''}`} id="flow-tab-4">
              <img className="flowchart-img" src="https://www.meritto.com/wp-content/uploads/2025/05/Flow-01-1-1.png"
                alt="Online Degree Programme Flow" />
            </div>

            
          </div>
        </div>
      </div>
    </section>




    <section className="section-spaces space-section pt-5 pb-5 mt-3 bg-light" style={{backgroundColor: '#f8fafc !important'}}>
      <div className="container pb-4">
        <div className="row justify-content-center mb-5">
          <div className="col-sm-12 col-md-10 text-center">
            <h2 className="fs-3 fw-bold mb-3" style={{color: '#0b2545'}}>Experience 360° marketing automation for enrollments</h2>
            <p className="text-muted mx-auto" style={{maxWidth: '800px', fontSize: '16px'}}>Automate engagement for your prospects across channels to ensure multiple touchpoints that lead to faster and increased conversions.</p>
          </div>
        </div>
        <div className="row g-4 align-items-stretch">
          {/*  Card 1  */}
          <div className="col-12 col-sm-6 col-lg-3 d-flex">
            <div className="card w-100 border-0 shadow-sm rounded-4 p-4 text-center hover-lift" style={{transition: 'transform 0.3s ease, box-shadow 0.3s ease'}}>
              <div className="mx-auto mb-4 d-flex align-items-center justify-content-center" style={{width: '75px', height: '75px', background: '#eef2ff', borderRadius: '50%'}}>
                <img src="https://www.meritto.com/wp-content/uploads/2021/08/Emails-min.png" alt="Email" style={{width: '40px', height: '40px', objectFit: 'contain'}} />
              </div>
              <h3 className="fs-5 fw-bold mb-3" style={{color: '#0b2545'}}>Email</h3>
              <p className="mb-0 text-muted" style={{fontSize: '15px', lineHeight: '1.6'}}>Automate emails based on prospects' admission journey.</p>
            </div>
          </div>
          {/*  Card 2  */}
          <div className="col-12 col-sm-6 col-lg-3 d-flex">
            <div className="card w-100 border-0 shadow-sm rounded-4 p-4 text-center hover-lift" style={{transition: 'transform 0.3s ease, box-shadow 0.3s ease'}}>
              <div className="mx-auto mb-4 d-flex align-items-center justify-content-center" style={{width: '75px', height: '75px', background: '#eef2ff', borderRadius: '50%'}}>
                <img src="https://www.meritto.com/wp-content/uploads/2021/08/SMS-min.png" alt="SMS" style={{width: '40px', height: '40px', objectFit: 'contain'}} />
              </div>
              <h3 className="fs-5 fw-bold mb-3" style={{color: '#0b2545'}}>SMS</h3>
              <p className="mb-0 text-muted" style={{fontSize: '15px', lineHeight: '1.6'}}>Nurture prospects through multilingual text messages.</p>
            </div>
          </div>
          {/*  Card 3  */}
          <div className="col-12 col-sm-6 col-lg-3 d-flex">
            <div className="card w-100 border-0 shadow-sm rounded-4 p-4 text-center hover-lift" style={{transition: 'transform 0.3s ease, box-shadow 0.3s ease'}}>
              <div className="mx-auto mb-4 d-flex align-items-center justify-content-center" style={{width: '75px', height: '75px', background: '#eef2ff', borderRadius: '50%'}}>
                <img src="https://www.meritto.com/wp-content/uploads/2021/08/WhatsApp-Business-API-min-1.png" alt="WhatsApp Business API" style={{width: '36px', height: '36px', objectFit: 'contain'}} />
              </div>
              <h3 className="fs-5 fw-bold mb-3" style={{color: '#0b2545'}}>WhatsApp Business API</h3>
              <p className="mb-0 text-muted" style={{fontSize: '15px', lineHeight: '1.6'}}>Engage with immersive messaging on WhatsApp.</p>
            </div>
          </div>
          {/*  Card 4  */}
          <div className="col-12 col-sm-6 col-lg-3 d-flex">
            <div className="card w-100 border-0 shadow-sm rounded-4 p-4 text-center hover-lift" style={{transition: 'transform 0.3s ease, box-shadow 0.3s ease'}}>
              <div className="mx-auto mb-4 d-flex align-items-center justify-content-center" style={{width: '75px', height: '75px', background: '#eef2ff', borderRadius: '50%'}}>
                <img src="https://www.meritto.com/wp-content/uploads/2021/08/Push-notification-min.png" alt="Push Notifications" style={{width: '40px', height: '40px', objectFit: 'contain'}} />
              </div>
              <h3 className="fs-5 fw-bold mb-3" style={{color: '#0b2545'}}>Push Notifications</h3>
              <p className="mb-0 text-muted" style={{fontSize: '15px', lineHeight: '1.6'}}>Ensure prompt prospect and counselor actions.</p>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .hover-lift:hover { transform: translateY(-8px); box-shadow: 0 12px 24px rgba(0,0,0,0.1) !important; z-index: 2; }
      `}</style>
    </section>



    <div id="navfix" className="d-none justify-content-center mt-2" data-height="170">
      <ul className="text-center nav nav-tabs d-flex justify-content-center">
        <li className="nav-item d-flex flex-column px-xl-4 px-4 mx-0">
          <a className="nav-link mx-auto position-static active" href="javascript:void(0);" data-href="#sec1">
            <span>1</span>
            <img src="https://www.meritto.com/wp-content/uploads/2021/08/Drip-Marketing-Workflows-min.png"
              className=" m-auto icons" alt="Marketing automation flow" />
            <strong className="mt-1 d-inline-block">Drip Marketing</strong>
          </a>
        </li>

        <li className="nav-item d-flex flex-column px-xl-4 px-4 mx-0">
          <a className="nav-link mx-auto position-static" href="#!" data-href="#sec2">
            <span>2</span>
            <img src="https://www.meritto.com/wp-content/uploads/2021/08/Personalized-tokens-icon-min.webp"
              className=" m-auto icons" alt="Marketing automation flow" />
            <strong className="mt-1 d-inline-block">Personalization</strong>
          </a>
        </li>

        <li className="nav-item d-flex flex-column px-xl-4 px-4 mx-0">
          <a className="nav-link mx-auto position-static" href="#!" data-href="#sec3"><span>3</span>
            <img src="https://www.meritto.com/wp-content/uploads/2021/08/Whatsapp-Business-API-icon-min.webp"
              className=" m-auto icons" alt="Whatsapp Business API" />
            <strong className="mt-1 d-inline-block">WhatsApp Automation</strong>
          </a>
        </li>

        <li className="nav-item d-flex flex-column px-xl-4 px-4 mx-0">

          <a className="nav-link mx-auto position-static" href="#!" data-href="#sec4"><span>4</span>
            <img src="https://www.meritto.com/wp-content/uploads/2021/08/Real-time-push-notifications-min.webp"
              className=" m-auto icons" alt="Real time push notifications" />
            <strong className="mt-1 d-inline-block">Push Notifications</strong>
          </a>
        </li>

        <li className="nav-item d-flex flex-column px-xl-4 px-4 mx-0">
          <a className="nav-link mx-auto position-static" href="#!" data-href="#sec5"><span>5</span>
            <img src="https://www.meritto.com/wp-content/uploads/2021/08/Real-time-segmentation-min.webp"
              className=" m-auto icons" alt="Real time segmentation" />
            <strong className="mt-1 d-inline-block">Applicant Experience</strong>
          </a>
        </li>

        <li className="nav-item d-flex flex-column px-xl-4 px-4 mx-0">
          <a className="nav-link mx-auto position-static" href="#!" data-href="#sec6"><span>6</span>
            <img src="https://www.meritto.com/wp-content/uploads/2021/08/In-Depth-Analytics-min.webp"
              className=" m-auto icons" alt="In-Depth Analytics" />
            <strong className="mt-1 d-inline-block">In-Depth Analytics</strong>
          </a>
        </li>
      </ul>
    </div>



    <section className="leadmgmnt-section space-section navfix-section" id="sec1">
      <div className="container">
        <div className="rounded">
          <div className="row align-items-md-center align-items-start py-3 py-lg-0">
            <div
              className="col-12 col-sm-6 col-md-6 order-1 order-lg-1 order-md-1  animated fadeIn duration2 eds-on-scroll">
              <div>
                <h2 className="pb-0 fs26">Automate Targeted communication through drip marketing workflows</h2>
                <p className="rs-div">Create engaging experiences for your prospects with automated communication on
                  different touchpoints including marketing emails, SMSes, and WhatsApp messages, without any manual
                  intervention. With an intuitive drip marketing workflow builder, trigger personalized communication
                  throughout the inquiry-to-enrollment journey whether it's on Lead/ Application/ Opportunity creation
                  or field updates, and their activity triggers, specific dates or even time intervals. Once set up,
                  your workflows run on autopilot, nurturing all to enrollment, so you can focus on strategy while your
                  enrollments scale in real time.
                </p>
              </div>
            </div>
            <div
              className="col-12 col-sm-6 col-md-6 order-2 order-lg-1 order-md-1 order-sm-1  animated fadeIn duration2 eds-on-scroll text-center">
              <img src="https://www.meritto.com/wp-content/uploads/2022/09/Automate-Communication-2.png"
                className=" scale-img w-100" alt="Automate Targeted" />
            </div>
          </div>
        </div>
      </div>
    </section>



    <section className="leadmgmnt-section space-section navfix-section" id="sec2">
      <div className="container">
        <div className="row align-items-center py-lg-0">
          <div
            className="col-12 col-sm-6 col-md-6 order-2 order-lg-1 order-md-1 order-sm-1  animated fadeIn duration2 eds-on-scroll  pr-md-5 pr-4">
            <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/05/Personalized-Tokens-2.png"
              className="scale-img w-75 " alt=" " />
          </div>
          <div className="col-12 col-sm-6 col-md-6 order-1 order-lg-1 order-md-1  animated fadeIn duration2 eds-on-scroll">
            <div className="pl-lg-4">
              <h2 className="pb-0 fs26">Personalize communication for effortless nurturing
              </h2>
              <p className="rs-div">Send personalized communication to the right prospect at the right time to
                drive your enrollments. Customize dynamic, personalized tokens for stage-specific marketing
                automation and make nurturing more effective than ever. Engage with the lead/ inquiries
                contextually based on their profile details, course, stage, disposition, activity, location,
                and numerous other parameters to channel prompt responses. Build powerful marketing
                workflows to target prospects at their very own stage in the enrollment journey and
                automatically re-assign leads to-and-with central/ local nurturing team, ensuring no lost
                opportunities.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>



    <section className="leadmgmnt-section space-section navfix-section" id="sec3">
      <div className="container">
        <div className="row align-items-center">
          <div
            className="col-12 col-sm-6 col-md-6 order-1 order-lg-1 order-md-1  eds-on-scroll eds-scroll-visible animated fadeIn duration2">
            <h2 className="pb-0 fs26">Nurture immersively with integrated Whatsapp Business API</h2>
            <p className="rs-div">With an open rate of over 98%, rich media messaging, and the ability to broadcast
              personalized communication, WhatsApp Business API coupled with the Meritto Marketing Automation
              platform provides a deeply immersive experience to your prospects, and improves brand recall like no
              other channel. You can also let <a className="text-primary text-decoration-none"
                href="https://www.meritto.com/chatbot-for-education/" target="_blank">Niaa, the Conversational Education
                chatbot</a>, take over your WhatsApp Business API account to nurture candidates 24x7x365.
            </p>
            <p className="rs-div">
              <a href="https://www.meritto.com/education-crm/whatsapp-business-api-for-education/">Read more &nbsp;<i
                  className="npfico-arrow-right" aria-hidden="true"></i></a>
            </p>
          </div>
          <div
            className="col-12 col-sm-6 col-md-6 order-2 order-lg-1 order-md-1 order-sm-1  eds-on-scroll pr-md-5 pr-4 eds-scroll-visible animated fadeIn duration2 text-center">
            <img src="https://www.meritto.com/wp-content/uploads/2022/09/WABA-Centre-Image-Coaching-2.png"
              className=" scale-img w-50" alt="Whatsapp Business API" />
          </div>
        </div>
      </div>
    </section>



    <section className="leadmgmnt-section space-section navfix-section" id="sec4">
      <div className="container">
        <div className="row align-items-center">
          <div
            className="col-12 col-sm-6 col-md-6 order-2 order-lg-1 order-md-1 order-sm-1  eds-on-scroll pr-md-5 pr-4 eds-scroll-visible animated fadeIn duration2">
            <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/11/field-update-via-automation.png"
              className=" scale-img w-75" alt="Push Notification" />
          </div>
          <div
            className="col-12 col-sm-6 col-md-6 order-1 order-lg-1 order-md-1  eds-on-scroll eds-scroll-visible animated fadeIn duration2">
            <h2 className="pb-0 fs26">Automatically update every field in your platform
            </h2>
            <p className="rs-div">Ensure your data stays accurate and aligned across the platform as fields update
              automatically, based on the logic you define. Whether you want to sync data or update it based on an
              action, everything stays consistent. And the result is confidence that you're always in the know,
              up-to-date reports, and more time for your teams to focus on engaging with students and driving
              conversions.
            </p>
            <div className="mt-3">
            </div>
          </div>
        </div>
      </div>
    </section>



    <section className="leadmgmnt-section space-section navfix-section" id="sec5">
      <div className="container">
        <div className="row align-items-center">
          <div
            className="col-12 col-sm-6 col-md-6 order-1 order-lg-1 order-md-1 order-sm-1  animated fadeIn duration2 eds-on-scroll ">
            <h2 className="pb-0 fs26">Deliver a supreme experience to your prospects
            </h2>
            <p className="rs-div">
              When prospects receive personalized communication timely, it prompts them to respond proactively,
              improves your brand reputation, and reinforces their decision to join your educational organization.
              Why make prospective students wait for updates or to get their queries answered when you can
              automate communication to engage and convert faster?
            </p>
          </div>
          <div
            className="col-12 col-sm-6 col-md-6 order-2 order-lg-2 order-md-2 order-sm-2  animated fadeIn duration1 eds-on-scroll pl-4 pl-md-5">
            <div className="ro-img">
              <img src="https://www.meritto.com/wp-content/uploads/2022/09/Customer-Satisfaction-1.png"
                className=" scale-img w-75" alt="Student’s PoV" />
            </div>
          </div>
        </div>
      </div>
    </section>



    <section className="leadmgmnt-section space-section navfix-section" id="sec6">
      <div className="container">
        <div className="row align-items-center">
          <div
            className="col-12 col-sm-6 col-md-6 order-1 order-lg-2 order-md-2 order-sm-2  animated fadeIn duration2 eds-on-scroll ">
            <h2 className="pb-0 fs26">Optimize automated workflows with in-depth analytics

            </h2>
            <p className="rs-div">Track, measure, and optimize your marketing automation workflows with a real-time
              overview and identify your top-performing channels. Drill-down reports to take strategic decisions
              in real-time and maximize ROI from marketing spend.
            </p>
          </div>
          <div
            className="col-12 col-sm-6 col-md-6 order-2 order-lg-1 order-md-1 order-sm-1  animated fadeIn duration1 eds-on-scroll">
            <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2025/05/21-2-1.png"
              className=" scale-img w-75" alt="Analytics" />
          </div>
        </div>
      </div>
    </section>



    <section className="space-section testimonial-section pt-5 pb-5">
      <div className="container">
        <h2 className="text-center mb-5" style={{color: '#0b2545', fontWeight: '700', fontSize: '28px'}}>Hear from Our Partners</h2>
        <div id="slider_7776" className="owl-carousel owl-theme testimonial-slider">
          {/*  Slide 1: Sourabh Rungta  */}
          <div className="item">
            <div className="tf-wrapper">
              <div className="tf-line-t"></div>
              <div className="tf-line-l"></div>
              <div className="tf-line-b"></div>
              <div className="tf-line-r"></div>
              <div className="tf-quote-tl">“</div>
              <div className="tf-quote-br">”</div>
              <div className="row align-items-center m-0" style={{padding: '30px 20px'}}>
                <div className="col-md-4 text-center mb-4 mb-md-0 pt-3">
                  <div className="tf-img-wrapper">
                    <div className="tf-img-bg"></div>
                    <img src="https://www.meritto.com/wp-content/uploads/2021/07/Sourabh-Rungta.png" alt="Sourabh Rungta" />
                  </div>
                </div>
                <div className="col-md-8 pl-md-4">
                  <p className="tf-text">Our teams are now connected more than ever, even when on the go. We never miss a pulse of what’s going on with our marketing campaigns, counseling efforts, and applications. Nothing slips through the cracks and with the real-time data that’s available on our Dashboards for a myriad of things, we’ve been able to make quick and informed decisions about optimizing and pivoting when needed. It’s exactly the reason why we thrived with minimal impact in the new world order today. <a href="https://www.meritto.com/client-testimonials/">Read more</a></p>
                  <p className="tf-author mt-3"><strong>Sourabh Rungta</strong>, Director, Rungta Group of Institutions</p>
                </div>
              </div>
            </div>
          </div>
          {/*  Slide 2: Neeraj Singh  */}
          <div className="item">
            <div className="tf-wrapper">
              <div className="tf-line-t"></div>
              <div className="tf-line-l"></div>
              <div className="tf-line-b"></div>
              <div className="tf-line-r"></div>
              <div className="tf-quote-tl">“</div>
              <div className="tf-quote-br">”</div>
              <div className="row align-items-center m-0" style={{padding: '30px 20px'}}>
                <div className="col-md-4 text-center mb-4 mb-md-0 pt-3">
                  <div className="tf-img-wrapper">
                    <div className="tf-img-bg"></div>
                    <img src="https://www.meritto.com/wp-content/uploads/2021/07/neeraj-singh.png" alt="Neeraj Singh" />
                  </div>
                </div>
                <div className="col-md-8 pl-md-4">
                  <p className="tf-text">NPF is really an amazingly powerful CRM, if properly leveraged, can provide valuable insights about our students or applicants. NPF helps deliver high-quality 360° service by making follow-ups and seamless customized end-to-end communications for every inquiry and also preserves a record of every enhanced communication, at ease. <a href="https://www.meritto.com/client-testimonials/">Read more</a></p>
                  <p className="tf-author mt-3"><strong>Neeraj Singh</strong>, Director Admissions, Reva University</p>
                </div>
              </div>
            </div>
          </div>
          {/*  Slide 3: Vineeta Sharma  */}
          <div className="item">
            <div className="tf-wrapper">
              <div className="tf-line-t"></div>
              <div className="tf-line-l"></div>
              <div className="tf-line-b"></div>
              <div className="tf-line-r"></div>
              <div className="tf-quote-tl">“</div>
              <div className="tf-quote-br">”</div>
              <div className="row align-items-center m-0" style={{padding: '30px 20px'}}>
                <div className="col-md-4 text-center mb-4 mb-md-0 pt-3">
                  <div className="tf-img-wrapper">
                    <div className="tf-img-bg"></div>
                    <img src="https://www.meritto.com/wp-content/uploads/2021/08/Website-Pic-copy.png" alt="Vineeta Sharma" />
                  </div>
                </div>
                <div className="col-md-8 pl-md-4">
                  <p className="tf-text">Being a marketer, I believe in numbers and with digital media replacing the traditional modes of advertisement, real-time analytics and actionable insights are the weapons with which a marketer fights her/his battles in an industry, as volatile as education. The various modules and dashboards that have been developed by Meritto to meet our requirements, provide us with ease of working and clarity in campaign management. This has enabled my team to keep a control on our various lead and application sources on a real-time basis. We hope that they will continue to grow and revolutionize the education industry. <a href="https://www.meritto.com/client-testimonials/">Read more</a></p>
                  <p className="tf-author mt-3"><strong>Vineeta Sharma</strong>, Director - Marketing, ITM University</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>



    <div className="modal fade" id="widgetModal" role="dialog">
      <div className="modal-dialog modal-lg  modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-body">
            <button type="button" className="close" data-dismiss="modal">×</button>
            <div className="npf_wgts" data-height="530px" data-w="8819bb51e7c5c4795c6bc9b3518b2e7a"></div>




          </div>
        </div>
      </div>
    </div>


  </div>{/*  .entry-content  */}
  </article>{/*  #post-##  */}

  </main>{/*  #main  */}
  </section>{/*  #primary  */}
  </div>{/*  #content  */}


  <section className="faq-section bg-light-blue pt-5 pb-5">
    <div className="container" style={{maxWidth: '900px'}}>
      <h2 className="faq-main-title mb-4">Frequently Asked Questions</h2>
      
      <div className="faq-list">
        {/*  FAQ Item 1  */}
        <div className="faq-card d-flex justify-content-between align-items-center" data-bs-toggle="collapse" data-bs-target="#ans_ai_1" aria-expanded="false" aria-controls="ans_ai_1">
          <div className="d-flex align-items-center">
            <span className="faq-icon-check me-3">
               <i className="fa-solid fa-square-check" style={{color: '#48d1a1', fontSize: '18px'}}></i>
            </span>
            <span className="faq-question-text">How AI enhances Meritto’s Marketing Automation?</span>
          </div>
          <div className="faq-icon-plus">
            <i className="fa-solid fa-plus"></i>
          </div>
        </div>
        <div id="ans_ai_1" className="collapse faq-body">
          <p className="mb-0">Using AI, Meritto’s Marketing Automation platform enables institutions to run their enrollment processes on auto-pilot. It uses AI to build powerful, stage-specific marketing workflows that nurture leads with personalized communication, such as SMS, emails, push notifications, and WhatsApp messages. By syncing real-time lead stage updates, it ensures timely engagement, and with intelligent nudges, it automatically guides leads to the next step—even during team downtime.</p>
        </div>

        {/*  FAQ Item 2  */}
        <div className="faq-card d-flex justify-content-between align-items-center mt-3" data-bs-toggle="collapse" data-bs-target="#ans_ai_2" aria-expanded="false" aria-controls="ans_ai_2">
          <div className="d-flex align-items-center">
            <span className="faq-icon-check me-3">
               <i className="fa-solid fa-square-check" style={{color: '#48d1a1', fontSize: '18px'}}></i>
            </span>
            <span className="faq-question-text">How does AI-powered marketing automation enhance operational efficiency?</span>
          </div>
          <div className="faq-icon-plus">
            <i className="fa-solid fa-plus"></i>
          </div>
        </div>
        <div id="ans_ai_2" className="collapse faq-body">
          <p className="mb-0">Meritto’s AI-powered enrollment platform automates repetitive marketing tasks, such as follow-ups, content delivery, and lead management. AI analyzes lead interactions and identifies when to send personalized communications, reducing the manual workload of your team. This not only frees up your team to focus on high-value activities but also ensures that no lead is overlooked, improving overall operational efficiency.</p>
        </div>

      </div>

      <div className="text-center mt-5">
        <h3 className="faq-still-questions d-inline-block me-3 mb-0">Still Have questions?</h3>
        <a href="mailto:connect@meritto.com" className="btn faq-email-btn">Email Us <i className="fa-solid fa-angle-right ms-1"></i></a>
      </div>
    </div>
  </section>

  <section className="cta-banner py-5 mt-0">
    <div className="container" style={{maxWidth: '1100px'}}>
      <div className="row align-items-center justify-content-between">
        <div className="col-md-9" style={{borderRight: '1px solid rgba(255,255,255,0.1)', paddingRight: '40px'}}>
          <h2 className="cta-title">Ready to automate your engagement efforts?</h2>
          <p className="cta-subtitle mb-0 mt-2">Let us walk you through our product and what you can achieve with it.</p>
        </div>
        <div className="col-md-3 text-md-center mt-4 mt-md-0 pl-md-4">
          <a href="javascript:void(0)" className="btn cta-btn" data-bs-toggle="modal" data-bs-target="#widgetModal">Schedule a demo <i className="fa-solid fa-angle-right ms-1"></i></a>
        </div>
      </div>
    </div>
  </section>
  <Footer />

    </div>
  );
}
