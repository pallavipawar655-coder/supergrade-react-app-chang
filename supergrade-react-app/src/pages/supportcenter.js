/* SupportCenter.js */
import React, { useState } from 'react';
import './supportcenter.css';
import Footer from "../components/Footer";
import { 
  Search, 
  ChevronRight,
  UserPlus,
  Key,
  UserCircle,
  ArrowUp,
  Settings,
  X,
  Plus,
  Minus,
  RotateCcw,
  Search as SearchIcon,
  HelpCircle,
  Accessibility
} from 'lucide-react';

const SupportCenter = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isAccessibilityOpen, setIsAccessibilityOpen] = useState(false);

  const zohoCategories = [     
    {
      id: "gettingstarted",
      title: "Getting Started",
      icon: "https://static.zohocdn.com/zohodeskstatic/app/fonts/productivitysuccess.6a52643056f89f824328.svg",
      description: "Kickstart your Meritto journey with guided setup essentials, best practices, and foundational checklists.",
      articles: 66,
      sections: 12
    },
    {
      id: "productguide",
      title: "Product Guide",
      icon: "https://static.zohocdn.com/zohodeskstatic/app/fonts/connect.f0e39873b3673c9b568e.svg",
      description: "Dive deep into Meritto’s core capabilities with comprehensive product walkthroughs and module-wise documentation.",
      articles: 192,
      sections: 25
    },
    {
      id: "howtos",
      title: "How To’s",
      icon: "https://static.zohocdn.com/zohodeskstatic/app/fonts/abacus.5c7e0fda767128265b14.svg",
      description: "Access step-by-step instructions for executing key actions across the Meritto platform.",
      articles: 175,
      sections: 24
    },
    {
      id: "solutioning",
      title: "Solutioning & Business Cases",
      icon: "https://static.zohocdn.com/zohodeskstatic/app/fonts/bag.94a850d721ba0de756b5.svg",
      description: "Explore recommended workflows, advanced configurations, and real-world implementations to get the most out of Meritto.",
      articles: 19,
      sections: 4
    },
    {
      id: "faqs",
      title: "FAQs & Troubleshooting",
      icon: "https://static.zohocdn.com/zohodeskstatic/app/fonts/analyse.4ec4074c1e1b076e050d.svg",
      description: "Find instant answers to common questions and quick fixes for known issues.",
      articles: 25,
      sections: 7
    },
    {
      id: "newsletters",
      title: "Product Newsletters",
      icon: "https://static.zohocdn.com/zohodeskstatic/app/fonts/bell.d20a9eecc9766d38721a.svg",
      description: "Monthly updates on new features, enhancements, and releases to help you get the most out of Meritto.",
      articles: 16,
      sections: null
    }
  ];

  return (
    <div className="support-center-container">
      {/* Header */}
      <header className="support-header">
        <div className="support-logo">
          <img src="https://help.meritto.com/portal/api/publicImages/208419000004015398?portalId=edbsn8127bb5cac1d2a212fbb1af1c6fa309cbeb94b497f26f282f6ccf192729bea61" alt="Meritto Help Center" />
        </div>
        <nav className="support-nav">
          <a href="#!" className="support-nav-link active">Home</a>
          <a href="#tickets" className="support-nav-link">My Tickets</a>
          <a href="#solutions" className="support-nav-link">Solutions</a>
          <a href="#community" className="support-nav-link">Community</a>
          <a href="#submit" className="support-nav-link">Submit Request</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="support-hero">
        <h1>How can we help you today?</h1>
        <div className="search-container">
          <Search className="search-icon" size={20} />
          <input 
            type="text" 
            className="search-input" 
            placeholder="Search for articles, guides, and more..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </section>

      {/* Main Content Area */}
      <div tabIndex="0" role="main" className="Layout__oneColumn" id="layoutContainer">
        <div className="Layout__layout1" data-id="column1"> 
          <div className="AppContainer__wrapper">
            <ul className="WidgetsContainer__widgetCont commonStyle__ulAlign">
              <li className="WidgetsContainer__lftWd">
                <div className="kbCategory__gridView commonStyle__flexWrapRow">
                  {zohoCategories.map((cat) => (
                    <div key={cat.id} className={`TitleContainer__container commonStyle__positionRel commonStyle__inlineBlock ${cat.id}`}>
                      <div className="TitleContainer__gridView commonStyle__flexColumn">
                        <div className="TitleContainer__header commonStyle__flexAcenter">
                          <div className="TitleContainer__headerIcon commonStyle__flexAcenter commonStyle__dFlex">
                            <span className="Avatar__square Avatar__large">
                              <img className="Avatar__img" src={cat.icon} alt={cat.title} />
                            </span>
                          </div>
                          <span className="TitleContainer__title commonStyle__inlineBlock commonStyle__wordBreak">
                            <a href="#!" className="Link__link commonStyle__link">{cat.title}</a>
                          </span>
                        </div>
                        <div className="TitleContainer__body">
                          <div className="TitleContainer__description commonStyle__wordBreak" title={cat.description}>
                            {cat.description}
                          </div>
                        </div>
                        <ul className="TitleContainer__content commonStyle__padding0">
                          <li className="TitleContainer__progressText commonStyle__inlineBlock">{cat.articles} Articles</li>
                          {cat.sections && (
                            <li className="TitleContainer__progressText commonStyle__inlineBlock">{cat.sections} Sections</li>
                          )}
                        </ul>
                      </div>
                      <a href="#!" className="TitleContainer__boxLink" aria-label={`View ${cat.title}`}></a>
                    </div>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Refined Integrated Login Section */}
      <section className="login-section-integrated" id="layoutContainer" style={{ minHeight: '377px', borderTop: '1px solid #eee' }}>
        <div className="Layout__layout1" data-id="column1">
          <div className="Signin__wrapper">
            <div className="Signin__loginBox commonStyle__dFlexJcAc">
              <div className="Signin__details undefined">
                <div className="Signin__part commonStyle__Wd50">
                  <div className="loginHeader">
                    <span className="Signin__title commonStyle__displayBlock commonStyle__fweight600">Already a member?</span>
                    <span data-id="portal_signin" className="Signin__subTitle commonStyle__displayBlock">Sign In</span>
                  </div>
                  <iframe 
                    title="Sign In" 
                    id="iamFrame" 
                    width="100%" 
                    frameBorder="0" 
                    scrolling="no" 
                    src="https://help.meritto.com/accounts/p/50029096445/signin?servicename=ZohoSupport&service_language=en&serviceurl=https%3A%2F%2Fhelp.meritto.com%2Fportal%2Fen%2Fmyarea&css_url=%2F%2Fstatic.zohocdn.com%2Fhelpcenter%2Fclassic%2Fcss%2Fhc_authentication.87a77b420cf42aac93a9.css&recoveryurl=https%3A%2F%2Fhelp.meritto.com%2Faccounts%2Fp%2F50029096445%2Fpassword%3Fservicename%3DZohoSupport%26serviceurl%3Dhttps%3A%2F%2Fhelp.meritto.com%2Fportal%2Fen%2Fmyarea%26service_language%3Den%26css_url%3D%252F%252Fstatic.zohocdn.com%252Fhelpcenter%252Fclassic%252Fcss%252Fhc_authentication.87a77b420cf42aac93a9.css" 
                    className="Signin__iframe Signin__iframeSpace"
                    style={{ minHeight: '350px' }}
                  ></iframe>
                </div>
                <div className="Signin__signPart">
                  <div className="Signin__userSigin commonStyle__dFlex Signin__newuser">
                    <div className="Signin__iconSign">
                      <UserPlus size={40} className="Icon__icon Icon__xxLarge" />
                    </div>
                    <div>
                      <div className="Signin__titleSign">New User? <span className="Signin__linkTitle"><a href="#!" className="Link__link2">Sign Up</a></span></div>
                      <div className="Signin__descriSingn">Create an account to submit tickets, read articles and engage in our community.</div>
                    </div>
                  </div>
                  <div className="Signin__userSigin commonStyle__dFlex Signin__forgotpassword">
                    <div className="Signin__iconSign">
                      <Key size={40} className="Icon__icon Icon__xxLarge" />
                    </div>
                    <div>
                      <div className="Signin__titleSign">Forgot Password? <span className="Signin__linkTitle"><a href="#!" className="Link__link2">Reset</a></span></div>
                      <div className="Signin__descriSingn">We will send a password reset link to your email address.</div>
                    </div>
                  </div>
                  <div className="Signin__userSigin commonStyle__dFlex Signin__agentlogin">
                    <div className="Signin__iconSign">
                      <UserCircle size={40} className="Icon__icon Icon__xxLarge" />
                    </div>
                    <div>
                      <div className="Signin__titleSign">Are you an Agent? <span className="Signin__linkTitle"><a href="#!" className="Link__link2">Login here</a></span></div>
                      <div className="Signin__descriSingn">You will be taken to the agent interface.</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SupportCenter;
// Webpack trigger
