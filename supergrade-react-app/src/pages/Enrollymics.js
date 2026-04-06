import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Enrollymics.css';
import Header from '../components/Header';
import { ArrowRight, CheckCircle, Award, Star, BookOpen, ShieldCheck, MessageSquare, Phone, Mail, MessageCircle } from 'lucide-react';
import herologo from "../assets/Supergrad-Logo.jpg";
import meritto from "../assets/meritto.png";
import twitter from "../assets/Twitter-Log-Black.png"
import facebook from "../assets/facebook.png"
import linkedin from "../assets/linkedin.png"
import insta from "../assets/insta.jfif"
import youtube from "../assets/youtube.png"
import nopaperforms from "../assets/NoPaperForms-Logo-01.png"

import collexo from "../assets/collexo-logo.png"
import uniapply from "../assets/uniapply-black.png"
import googleplay from "../assets/google-play-1.png"
import ios from "../assets/ios.png"
import supergrad from "../assets/Supergrad-Logo.jpg"

const Enrollymics = () => {
  const [activeTab, setActiveTab] = useState('skill');
  const [credentialTab, setCredentialTab] = useState('specialist');
  const [activeFaq, setActiveFaq] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const skillCerts = [
    {
      id: 1,
      title: "Agentic AI Practitioner for Enrollments",
      desc: "Demonstrate your proficiency of the fundamentals and implementation of Agentic AI for student enrollments. Earn a certification that validates your knowledge of how AI agents can be applied across student engagement and admissions processes, and how institutions can use them to improve responsiveness, scale support, and strengthen enrollment operations.",
      isNew: true,
      comingSoon: true,
      img: "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2026/03/agentic-ai-icon.svg"
    },
    {
      id: 2,
      title: "Enrollment Marketing on Meta",
      desc: "Validate your expertise in leveraging Meta platforms to boost your enrollment numbers. Prove your skills in strategizing targeted enrollment campaigns, ensuring you can effectively reach and attract prospective students.",
      isNew: false,
      comingSoon: false,
      img: "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/07/Enrollment-Marketing-on-Meta-01.svg"
    },
    {
      id: 3,
      title: "Advertising on Google Network",
      desc: "Demonstrate your proficiency in creating impactful ad campaigns on the Google Network. From keyword research and ad creation to performance analysis and optimization, elevate your digital marketing expertise.",
      isNew: false,
      comingSoon: false,
      img: "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/07/Advertising-on-Google-Network.svg"
    },
    {
      id: 4,
      title: "Essentials of DPDPA Compliance for Educational Organizations",
      desc: "Demonstrate your understanding of the DPDPA, in order to lead your institution with compliant and responsible data management practices, and safeguard student data to uphold high standards of personal data security.",
      isNew: false,
      comingSoon: false,
      img: "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/10/DPDP.svg"
    },
    {
      id: 5,
      title: "Modern Engagement Tools",
      desc: "Display your potential to create meaningful and impactful real-time interactions with prospective students, and enhance student engagement using modern tools that go beyond traditional channels.",
      isNew: false,
      comingSoon: false,
      img: "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/07/Modern-Engagement-Tools.svg"
    },
    {
      id: 6,
      title: "Digital Marketing for Educational Organizations",
      desc: "Highlight your expertise in optimizing an education organization’s online presence. This certification allows you to prove your skills in driving traffic, boosting visibility, and effectively communicating your value to potential students.",
      isNew: false,
      comingSoon: false,
      img: "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/07/SEO-for-Education-Organizations.svg"
    },
    {
      id: 7,
      title: "Social Media Marketing for Enrollment Growth",
      desc: "Demonstrate your competence in leveraging social media platforms to boost student enrollment. Prove your ability to create and execute effective social media strategies that yield high ROI and drive higher conversions.",
      isNew: false,
      comingSoon: false,
      img: "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/07/Social-Media-Marketing-for-Enrollment-Growth.svg"
    },
    {
      id: 8,
      title: "WhatsApp Business API",
      desc: "Seize your rightful position as an expert in leveraging the full potential of WhatsApp to convert and enroll more students. Showcase your ability in utilizing this powerful tool to engage with students at every step of their enrollment journey.",
      isNew: false,
      comingSoon: false,
      img: "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/04/WhatsApp-Business-Api.svg"
    },
    {
      id: 9,
      title: "Student Journey Analytics",
      desc: "Validate your proficiency in interpreting and optimizing the comprehensive student journey, from initial inquiry to enrollment. This certification demonstrates your ability to understand student behavior and enhance their overall student experience.",
      isNew: false,
      comingSoon: false,
      img: "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/04/Studnet-Jourmey-Analytics.svg"
    },
    {
      id: 10,
      title: "Enrollment Analytics",
      desc: "Showcase your expertise in analyzing and strategizing data-driven enrollment processes. Through this certification, you can exhibit your ability to analyze enrollment patterns and make data-driven decisions to attract, engage and enroll more students.",
      isNew: false,
      comingSoon: false,
      img: "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/04/Enrollment-Analytics.svg"
    }
  ];

  const roleCerts = [
    {
      id: 1,
      title: "Sales",
      desc: "Obtain a certificate that boosts your credibility in the sales domain, marking you as a notable enrollment professional. Showcase your expertise in implementing effective sales strategies and contribute to the overall growth of your education organization.",
      isNew: false,
      comingSoon: false,
      img: "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/04/Sales.svg"
    },
    {
      id: 2,
      title: "Counseling",
      desc: "Achieve certification that underscores your prowess as a lead nurturing expert and mentor in counseling. Showcase your expertise in guiding prospective students through every stage of the enrollment journey through effective communication strategies and automated workflows.",
      isNew: false,
      comingSoon: false,
      img: "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/04/Counselling.svg"
    },
    {
      id: 3,
      title: "Marketing",
      desc: "Gain recognition as a standout marketing professional, known for driving enrollment with compelling campaigns. Demonstrate your ability in enhancing your education organization’s visibility, and attracting students in today’s competitive educational landscape.",
      isNew: false,
      comingSoon: false,
      img: "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/04/Marketing.svg"
    },
    {
      id: 4,
      title: "Admissions",
      desc: "Earn your badge of distinction in admissions, helping guide the path for future leaders. Showcase your ability to evaluate applications, interact with prospective students, and ensure a smooth and efficient admissions experience.",
      isNew: false,
      comingSoon: false,
      img: "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/04/Admission.svg"
    },
    {
      id: 5,
      title: "Finance",
      desc: "Validate your expertise with a certificate that showcases your finesse in financial strategies for enrollment growth. This certification allows you to prove your ability to analyze financial data, develop budgets, and implement financial plans that support your education organization’s goals.",
      isNew: false,
      comingSoon: false,
      img: "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/04/Finance.svg"
    }
  ];

  const advancedCerts = [
    {
      id: 1,
      title: "Advanced Sales",
      desc: "Present your mastery in advanced sales techniques to drive your education organization’s success and growth. Through this certification, demonstrate your expertise in implementing sophisticated sales strategies, closing high-value deals, and contributing significantly to your education organizations’ revenue.",
      isNew: true,
      comingSoon: false,
      img: "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/04/Sales.svg"
    },
    {
      id: 2,
      title: "Advanced Counseling",
      desc: "Exhibit your proficiency in advanced counseling methodologies for effectively nurturing and converting prospects. By earning this certification, you validate your credibility in crafting personalized communication strategies, leveraging automation tools and best practices.",
      isNew: true,
      comingSoon: false,
      img: "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/04/Counselling.svg"
    },
    {
      id: 3,
      title: "Advanced Marketing",
      desc: "Highlights your skills in sophisticated marketing strategies, advanced data analytics, and innovative techniques to optimize your enrollment efforts. Gain a competitive edge and drive significant growth for your education organization with this advanced certification.",
      isNew: true,
      comingSoon: false,
      img: "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/04/Marketing.svg"
    },
    {
      id: 4,
      title: "Advanced Admissions",
      desc: "Show off your capability in optimizing advanced admissions strategies for enhanced efficiency and outcomes. Through this certification, demonstrate your expertise in advanced strategies in applicant evaluation, data-driven decision making, and personalized outreach to improve enrollments.",
      isNew: true,
      comingSoon: false,
      img: "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/04/Admission.svg"
    },
    {
      id: 5,
      title: "Advanced Finance",
      desc: "Earn your badge of honor and prove your ability to handle complex financial analyses, develop strategic financial plans, and ensure the financial health and sustainability of your education organization.",
      isNew: true,
      comingSoon: false,
      img: "https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2024/04/Finance.svg"
    }
  ];

  const activeCerts = activeTab === 'skill' ? skillCerts : activeTab === 'role' ? roleCerts : advancedCerts;

  const testimonials = [
    {
      img: "https://www.meritto.com/wp-content/uploads/2026/02/shraddha-jain.jpg",
      text: "This program offered deep insights into student counseling frameworks, behavioral understanding, and effective engagement strategies. Grateful to the Meritto team for this valuable learning opportunity, and excited to apply these insights to drive meaningful impact in student recruitment and enrollment.",
      avatar: "https://www.meritto.com/wp-content/uploads/2026/02/shraddha-jain.png",
      name: "Shraddha Jain",
      designation: "Associate",
      department: "PhysicsWallah"
    },
    {
      img: "https://www.meritto.com/wp-content/uploads/2026/02/priyranjan-jha.jpg",
      text: "Excited to share that I’ve achieved my Google Network Professional Certification, strengthening my expertise in Enrollment Analytics and data-driven marketing. This recognition from #EnrollymicsByMeritto reflects my ability to leverage advanced Google Ads strategies, performance insights, and analytics to drive qualified leads, improve application rates, and support measurable enrollment growth for educational institutions.",
      avatar: "https://www.meritto.com/wp-content/uploads/2026/02/priyranjan-jha.png",
      name: "Priyanjan Jha",
      designation: "Marketing Manager",
      department: "LetzUpgrade"
    },
    {
      img: "https://www.meritto.com/wp-content/uploads/2026/02/dr.-faiza-rifat.jpg",
      text: "This certification has enhanced my expertise in admissions processes, technology, and strategies to enhance the student enrollment journey.",
      avatar: "https://www.meritto.com/wp-content/uploads/2026/02/dr.-faiza-rifat.png",
      name: "Dr. Faiza Rifat",
      designation: "Team Manager",
      department: "Admissions, Apex University"
    },
    {
      img: "https://www.meritto.com/wp-content/uploads/2026/02/somanshu-vishnoi.jpg",
      text: "This certification is a recognition of my deep expertise in Enrollment Analytics mastering advanced techniques that help drive student enrollment growth through data-driven decisions and strategic insights.",
      avatar: "https://www.meritto.com/wp-content/uploads/2026/02/user-img.png",
      name: "Somanshu Vishnoi",
      designation: "Senior Associate",
      department: "Academic Operations Results PhysicsWallah"
    },
    {
      img: "https://www.meritto.com/wp-content/uploads/2026/02/rushikesh-kendre.jpg",
      text: "This certification has helped me deepen my understanding of Meta Ads, advanced targeting, remarketing, and optimization strategies, key skills for enhancing enrollment marketing efforts in the education sector. Grateful for the learning experience and looking forward to applying these insights in my journey.",
      avatar: "https://www.meritto.com/wp-content/uploads/2026/02/rushikesh-kendre.png",
      name: "Rushikesh Kendrei",
      designation: "Marketing Manager",
      department: "Pimpri Chinchwad University, Pune"
    }
  ];

  const credentialCategories = [
    "Sales",
    "Counseling",
    "Marketing",
    "Admission",
    "Finance",
    "WhatsApp Business API",
    "Student Journey Analytics",
    "Enrollment Analytics",
    "Agentic AI Practitioner"
  ];

  const getCredentialDescription = () => {
    switch (credentialTab) {
      case 'beginner':
        return "Participants who score between 33-49 points out of 100 will earn the \u201CBeginner\u201D certification level. This indicates that they have a fundamental understanding of Meritto and serves as a starting point for individuals who are new to the platform and seeking to build a strong knowledge base.";
      case 'professional':
        return "Participants who score between 50-79 points will earn the \u201CProfessional\u201D certification level. This indicates that they are experts who understand the subject matter covered in the quiz and can bring substantial results to the education organizations they work for.";
      case 'specialist':
      default:
        return "Participants who score between 80-100 points will earn the \u201CSpecialist\u201D certification level. This indicates that they have a mastery level understanding of the subject matter covered in the quiz and can bring tremendous positive impact at the education organizations they work for.";
    }
  };

  const currentCredentialLogo = {
    beginner: 'https://www.meritto.com/wp-content/uploads/2023/06/Beginner-certification-logo.png',
    professional: 'https://www.meritto.com/wp-content/uploads/2023/06/Professional-certification-logo.png',
    specialist: 'https://www.meritto.com/wp-content/uploads/2023/06/Specialist-certification-logo.png'
  }[credentialTab];

  const enrollymicsVideos = [
    "gDPRiP9Y8W8", "hP3ysYrJZy4", "tqhrBiCttW4", "Xq9MadkeWp8", 
    "L2Uowy6aKn4", "NduSKVOSf_c", "Ex7ELxkDI14", "lE8sWkLyLL8", 
    "vvSLIQq2h0w", "4luWAiatQvA", "e3l_sHT5xVY", "47XRLs30A1E", 
    "hQ_fEyRpJFs", "odwiK_vkRfM", "JooRGWdeBtw", "8Xops4t4A5M"
  ];

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const faqs = [
    {
      question: "What is #EnrollymicsByMeritto?",
      answer: <><p>#EnrollymicsByMeritto is an industry-first, free, skill-centric certification program designed for individuals in student recruitment and enrollment to grow their credentials and their education organizations. It offers certifications in the most sought-after skills like Sales, Marketing, Counseling, Finance, and Admissions.</p><p>Individuals can prepare through hands-on platform experiences, Meritto resources, articles, and videos, #InsightsByMeritto, and by attending #EvolveByMeritto sessions. Upon successful completion of online tests, individuals earn industry-recognized certifications which can be added to their LinkedIn profiles, emphasizing their expertise. The certification program also provides an opportunity to join Meritto’s 50,000-strong community.</p></>
    },
    {
      question: "How can I add my #EnrollymicsByMeritto certification to my LinkedIn profile?",
      answer: <><p>Adding the #EnrollymicsByMeritto certification to your LinkedIn is simple. Just follow these steps:<br/>1. Click the “Me” icon on your LinkedIn homepage, then choose “View Profile.” Select “Add profile section” in the introduction.<br/>2. From the “Recommended” dropdown, choose “Add licenses &amp; certifications.” In the pop-up window, input your certification details.<br/>3. Type the issuing organization’s name and select the correct one from the dropdown list so its logo will be displayed.<br/>4. Click “Save”. Your certification should now be visible on your LinkedIn profile.</p><p>Showcase your achievement with pride!</p></>
    },
    {
      question: "Are there any hidden charges or fees for the #EnrollymicsByMeritto certification program?",
      answer: <><p>Our mission is to empower individuals like you in the education industry. The assessment and certification process is entirely free, ensuring that you can focus on showcasing your expertise without any financial concerns.</p></>
    },
    {
      question: "Can I register for multiple certification tracks at once?",
      answer: <><p>Yes, you can! We believe in holistic growth. Feel free to enroll in as many tracks as you wish to diversify your skill set.</p></>
    },
    {
      question: "I’ve finished my assessment. When will my certificate be available?",
      answer: <><p>Congratulations on completing your assessment! #EnrollymicsByMeritto instantly awards certificates upon successful assessment completion. You can download and flaunt your achievement immediately.</p></>
    },
    {
      question: "What’s the validity period of an #EnrollymicsByMeritto certificate?",
      answer: <><p>Each certificate comes with a unique link that remains valid up to the certification expiry date, while the validity itself is typically around one year.</p></>
    },
    {
      question: "When can I retake the exam if I failed it?",
      answer: <><p>You can retake the exam after preparing for it again, after the current validity has expired.</p></>
    },
    {
      question: "I completed an exam, but I want to improve my score. How can I do that?",
      answer: <><p>Congratulations on successfully passing the assessment! While you can’t directly improve this specific score or grade, you can retake the assessment after the validity of your current certificate has expired to improve your score. So prepare well and all the best for your next assessment!</p></>
    }
  ];

  return (
    <div className="enrollymics-container">
      <Header />

      {/* Hero Section */}
      <header className="academy-banner">
        <div className="container d-flex align-items-center">
            <div className="hero-content-wrapper">
                <h1>Grow your credentials,<br/>Grow your educational organization</h1>
                <p className="academy-desc">Sign up to earn certifications in the most coveted skills essential for student recruitment and enrollment.</p>
                <Link to="/DemoForm" className="btn-primary" style={{padding: '12px 30px', fontSize: '16px'}}>Register Now</Link>
            </div>
            <div className="hero-logo-wrapper d-none d-md-block">
                <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2023/06/Enrollymics-logo.png" alt="Enrollymics Logo" className="hero-logo-img" />
            </div>
        </div>
      </header>

      {/* How it works */}
      <section className="how-it-works">
        <h2 className="section-title">Here’s how #EnrollymicsByMeritto works</h2>
        <div className="how-it-works-grid">
          <div className="work-step">
            <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2023/05/Prepare-as-much.png" alt="Prepare" />
            <h4>Prepare as much as you can</h4>
            <p>Get a thorough hands-on experience of the platform. Explore product articles, videos, blogs, and Meritto Academy.</p>
          </div>
          <div className="work-step">
            <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2023/05/Clear-the.png" alt="Assessment" />
            <h4>Take the assessment for free</h4>
            <p>Showcase your industry expertise with our range of online tests based on whatever interests you.</p>
          </div>
          <div className="work-step">
            <img src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2023/05/Earn-your.png" alt="Certifications" />
            <h4>Earn industry-recognized certifications</h4>
            <p>Get credentials to add to your LinkedIn and stand out from the crowd.</p>
          </div>
        </div>
      </section>

      {/* Certifications Tabs */}
      <section className="certifications-section">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 text-center mb-5">
              <h2 className="fs-26 font-weight-bold mb-1" style={{ fontSize: '26px' }}>Certifications that matter for you and your educational organization</h2>
              <p className="text-secondary mb-3">From role-focused to skill-centric certifications, we’ve got you covered. Dive in and sign up for those that pique your interest!</p>
            </div>
            <div className="col-12" style={{ marginBottom: '50px' }}>
              <div className="tabs-container">
                <button 
                  className={`tab-btn ${activeTab === 'skill' ? 'active' : ''}`}
                  onClick={() => setActiveTab('skill')}
                >
                  Skill-centric certifications
                </button>
                <button 
                  className={`tab-btn ${activeTab === 'role' ? 'active' : ''}`}
                  onClick={() => setActiveTab('role')}
                >
                  Role-specific certifications
                </button>
                <button 
                  className={`tab-btn ${activeTab === 'advanced' ? 'active' : ''}`}
                  onClick={() => setActiveTab('advanced')}
                >
                  Advanced certifications
                </button>
              </div>
            </div>
          </div>

          <div className="text-center text-secondary mb-5" style={{ minHeight: '30px' }}>
            {activeTab === 'skill' && <p>Showcase your expertise and grow your credentials with targeted certifications</p>}
            {activeTab === 'role' && <p>Purpose-built certifications for your specific role in the education sector</p>}
            {activeTab === 'advanced' && <p>Show the world that you’re equipped with the expertise to advance your education organization to new heights</p>}
          </div>

          <div className="cert-grid">
            {activeCerts.map((cert) => (
              <div key={cert.id} className={`cert-card ${cert.comingSoon ? 'coming-soon' : ''}`}>
                {cert.isNew && <div className="badge-new">NEW</div>}
                <div style={{ flexGrow: 1 }}>
                  <img src={cert.img} alt={cert.title} style={{ width: '35px', marginBottom: '15px' }} loading="lazy" />
                  <h4 style={{ fontSize: '18px', marginBottom: '15px', fontWeight: 'bold' }}>{cert.title}</h4>
                  <p style={{ fontSize: '14px', color: '#5f6b7a', marginBottom: '20px' }}>{cert.desc}</p>
                </div>
                <Link to="/DemoForm" className="btn-cert text-center" style={{ textDecoration: 'none' }}>
                  {cert.comingSoon ? 'Coming Soon' : 'Get Certified'}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-0 my-md-0 mt-0 mb-0 pt-3 pt-md-5 position-relative enrollymics-testimonial-section">
        <div className="container pt-4">
          <h2 className="font-weight-bold fs-26 h2 pb-0 text-center mb-5" style={{ fontSize: '26px' }}>
            Here’s why getting #EnrollymicsByMeritto certified should matter to you
          </h2>
        </div>
        <div className="container-fluid enrollymicsCertificate">
          <div className="testimonial-track">
            {testimonials.map((t, index) => (
              <div key={index} className="sa_hover_container">
                <div className="testimonial-card h-100">
                  <div className="certificate-wrap">
                    <img alt="Certificate" className="img-fluid cert-thumb" src={t.img} loading="lazy" />
                  </div>
                  <div className="testimonial-text-wrap">
                    <img alt="" className="quotes quote-icon quote-left" src="https://www.meritto.com/wp-content/uploads/2026/02/qoutation-mark-left.png" loading="lazy" />
                    <p className="testimonial-text">{t.text}</p>
                    <img alt="" className="quotes quote-right" src="https://www.meritto.com/wp-content/uploads/2026/02/qoutation-mark-right.png" loading="lazy" />
                  </div>
                  <div className="testimonial-user d-flex align-items-center">
                    <img alt={t.name} className="user-avatar" src={t.avatar} loading="lazy" />
                    <div className="user-details ms-3" style={{ marginLeft: '15px' }}>
                      <h2 className="mb-0 fs-16 fw-bold">{t.name}</h2>
                      <span className="designation d-block text-muted" style={{ display: 'block' }}>{t.designation}</span>
                      <span className="department d-block text-muted" style={{ display: 'block' }}>{t.department}</span>
                    </div>
                  </div>  
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Recognized Credentials */}
      <section className="py-5 section-industry-recognized" style={{ background: '#f6f9fe' }}>
        <div className="container pt-4">
          <h2 className="text-center mb-1 font-weight-bold" style={{ fontSize: '26px' }}>Earn industry-recognized credentials</h2>
          <p className="text-center text-dark mb-5" style={{ fontSize: '16px', color: '#444' }}>
            Join hundreds of professionals who proudly display their #EnrollymicsByMeritto credentials. Here’s a quick glimpse of them.
          </p>

          <div className="row justify-content-center mb-4">
            <div className="col-12" style={{ marginBottom: '20px' }}>
              <div className="tabs-container">
                <button 
                  className={`tab-btn ${credentialTab === 'specialist' ? 'active' : ''}`}
                  onClick={() => setCredentialTab('specialist')}
                >
                  Specialist Certification
                </button>
                <button 
                  className={`tab-btn ${credentialTab === 'professional' ? 'active' : ''}`}
                  onClick={() => setCredentialTab('professional')}
                >
                  Professional Certification
                </button>
                <button 
                  className={`tab-btn ${credentialTab === 'beginner' ? 'active' : ''}`}
                  onClick={() => setCredentialTab('beginner')}
                >
                  Beginner Certification
                </button>
              </div>
            </div>
          </div>

          <div className="d-inline-block w-100 mb-4">
            <p className="col-12 col-md-10 mx-auto text-center" style={{ fontSize: '14px', color: '#666', lineHeight: '1.6' }}>
              {getCredentialDescription()}
            </p>
          </div>

          <div className="container-fluid enrollymicsCertificate" style={{ padding: '0' }}>
            <div className="testimonial-track" style={{ padding: '20px 0' }}>
              {credentialCategories.map((cat, index) => (
                <div key={index} className="sa_hover_container" style={{ minWidth: '250px', padding: '10px' }}>
                  <div className="bg-white p-4" style={{ borderRadius: '12px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                    <img src={currentCredentialLogo} alt={`${cat} ${credentialTab}`} style={{ height: '80px', objectFit: 'contain', marginBottom: '15px' }} loading="lazy" />
                    <h5 className="mb-0 text-center" style={{ fontWeight: 600, fontSize: '15px', color: '#333' }}>
                      {cat} <br/> {credentialTab.charAt(0).toUpperCase() + credentialTab.slice(1)}
                    </h5>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why get certified */}
      <section className="py-5" style={{ background: '#fff', overflow: 'hidden' }}>
        <div className="container pt-4">
          <div className="row">
            <div className="col-12">
              <h2 className="text-center mb-5 font-weight-bold" style={{ fontSize: '26px' }}>
                Why get certified with #EnrollymicsByMeritto?
              </h2>
              <div className="row align-items-start justify-content-center">
                <div className="col-12 col-md-4 text-center mb-4">
                  <img 
                    alt="Enrollymics Landing Page color" 
                    style={{ maxHeight: '60px' }} 
                    className="mb-2 img-fluid" 
                    src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2023/04/Enrollymics-Landing-Page-color.png" 
                    loading="lazy" 
                  />
                  <p className="mb-0 mt-3 text-center mx-auto px-2" style={{ maxWidth: '280px', color: '#555', fontSize: '15px' }}>
                    Show off your expertise and earn industry-recognized credentials to share on LinkedIn
                  </p>
                </div>
                <div className="col-12 col-md-4 text-center mb-4">
                  <img 
                    alt="Enrollymics Landing Page team" 
                    style={{ maxHeight: '60px' }} 
                    className="mb-2 img-fluid" 
                    src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2023/04/Enrollymics-Landing-Page-team.png" 
                    loading="lazy" 
                  />
                  <p className="mb-0 mt-3 text-center mx-auto px-2" style={{ maxWidth: '280px', color: '#555', fontSize: '15px' }}>
                    Become a part of Meritto’s exclusive community
                  </p>
                </div>
                <div className="col-12 col-md-4 text-center mb-4">
                  <img 
                    alt="Career Growth Icons" 
                    style={{ maxHeight: '60px' }} 
                    className="mb-2 img-fluid" 
                    src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2023/09/Career-Growth-Icons.png" 
                    loading="lazy" 
                  />
                  <p className="mb-0 mt-3 text-center mx-auto px-2" style={{ maxWidth: '280px', color: '#555', fontSize: '15px' }}>
                    Accelerate your career growth with in-demand skills, setting you apart in the industry.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Verify Credential */}
      <section className="py-5 bg-light" style={{ background: '#f6f9fe' }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-12 col-md-6 mb-4 mb-md-0">
              <h2 className="mb-3 font-weight-bold" style={{ fontSize: '26px' }}>Verify an #EnrollymicsByMeritto Credential</h2>
              <p className="text-secondary" style={{ fontSize: '15px', lineHeight: '1.6', color: '#5f6b7a' }}>
                With Enrollymics, users receive certifications instantly upon successfully completing their assessments. These certifications go beyond a simple credential, they serve as validated proof of role-based mastery and demonstrate a user’s proficiency in applying the right tools effectively. Each certificate can be downloaded and is accompanied by a unique verification link, valid until the certification’s expiry date. This link allows anyone to easily verify the assessment attempt, the certificate itself, and its ongoing validity, ensuring transparency and credibility at every step.
              </p>
              {/* <a href="#" className="main-action btn btn-primary mt-2 d-none">Request Verification</a> */}
            </div>
            <div className="col-12 col-md-6 text-center text-md-right">
              <img 
                alt="Verify Credential" 
                className="img-fluid mt-4 mt-md-0 ml-auto d-none d-md-inline-block" 
                src="https://dzcu0rfa3nwu9.cloudfront.net/wp-content/uploads/2023/05/Enrollymics-Landing-Vector.png" 
                loading="lazy" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Video Library */}
      <section className="py-5" style={{ background: '#fff' }}>
        <div className="container">
          <h2 className="mb-2 text-dark fs-26 h2 text-center font-weight-bold" style={{ fontSize: '26px' }}>
            Your video library to all things #EnrollymicsByMeritto
          </h2>
          <p className="text-center text-secondary mb-5">
            Here's a curated collection of videos designed to guide you through every step of your #EnrollymicsByMeritto journey
          </p>
        </div>
        <div className="container-fluid enrollymicsVideo" style={{ padding: '0' }}>
          <div className="testimonial-track" style={{ padding: '20px 0' }}>
            {enrollymicsVideos.map((videoId, idx) => (
              <div key={idx} className="sa_hover_container" style={{ minWidth: '450px', padding: '0 15px' }}>
                <a href={`https://www.youtube.com/watch?v=${videoId}`} target="_blank" rel="noopener noreferrer" className="d-block position-relative" style={{ borderRadius: '12px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
                   <div 
                    className="play-button" 
                    style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '70px', height: '70px', background: 'rgba(255, 0, 0, 0.9)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2, transition: 'transform 0.3s ease' }}
                   >
                     <div style={{ width: 0, height: 0, borderTop: '15px solid transparent', borderBottom: '15px solid transparent', borderLeft: '22px solid #fff', marginLeft: '5px' }}></div>
                   </div>
                   <img 
                    src={`https://img.youtube.com/vi/${videoId}/sddefault.jpg`} 
                    alt={`Enrollymics Video ${idx + 1}`} 
                    className="img-fluid w-100" 
                    style={{ display: 'block', transition: 'opacity 0.3s ease' }}
                    onMouseOver={(e) => { e.currentTarget.style.opacity = '0.8'; e.currentTarget.previousSibling.style.transform = 'translate(-50%, -50%) scale(1.1)'; }}
                    onMouseOut={(e) => { e.currentTarget.style.opacity = '1'; e.currentTarget.previousSibling.style.transform = 'translate(-50%, -50%) scale(1)'; }}
                   />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-5 position-relative faqContainer bglight" style={{ background: '#f6f9fe' }}>
        <div className="container pt-3 pb-3 pt-md-5 pb-md-5">
          <div className="schema-faq schema-faq-accordion py-3">
            <div className="faq-heading pb-3 text-center">
              <h2 className="text-dark font-weight-bold mb-0 fs-26 pb-0" style={{ fontSize: '26px' }}>Frequently Asked Questions</h2>
              <p className="text-muted mt-2 fs-16 mb-3 d-block">
                Get answers to frequently asked questions about #EnrollymicsByMeritto.
              </p>
            </div>
            
            <div className="faq-list mt-4 col-md-10 mx-auto">
              {faqs.map((faq, index) => (
                <div key={index} className="faq-block mb-3 bg-white" style={{ borderRadius: '8px', border: '1px solid #eaeaea', overflow: 'hidden' }}>
                  <div className="faq-heading px-4 py-3 cursor-pointer d-flex justify-content-between align-items-center" onClick={() => toggleFaq(index)} style={{ cursor: 'pointer' }}>
                    <h2 className="faq-title mb-0" style={{ fontSize: '18px', fontWeight: 600, color: '#333' }}>
                      <span className="mark-question mr-2" style={{ marginRight: '10px' }}>✅</span> 
                      {faq.question}
                    </h2>
                    <span className="faq-icon font-weight-bold" style={{ fontSize: '24px', color: '#0260c9', lineHeight: '1' }}>
                      {activeFaq === index ? '−' : '+'}
                    </span>
                  </div>
                  {activeFaq === index && (
                    <div className="faq-content px-4 pb-3 pt-1 border-top" style={{ borderTop: '1px solid #f5f5f5', color: '#555', fontSize: '15px', lineHeight: '1.6' }}>
                      <div className="faq-a pt-3">
                        {faq.answer}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="row mt-5 mb-4 mb-md-0">
              <div className="col-12">
                <div className="align-items-center d-flex justify-content-center mb-3">
                  <h3 className="fs-24 mb-0 mr-4" style={{ fontSize: '20px', marginRight: '20px' }}>Still Have questions?</h3>
                  <a href="mailto:connect@meritto.com" className="btn-outline" style={{ padding: '10px 25px', borderRadius: '6px', fontWeight: 'bold' }}>
                    Email Us
                  </a>
                </div>
              </div>
            </div>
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
            <div className="chat-widget-container">
              <div className="chat-tooltip">
                <div className="chat-tooltip-logo">
                  <span className="logo-dot blue-dot" style={{ width: 6, height: 6 }}></span>
                  <span className="logo-dot pink-dot" style={{ width: 6, height: 6, top: -2 }}></span>
                  <span className="logo-dot yellow-dot" style={{ width: 6, height: 6, top: 2 }}></span>
                </div>
                <span style={{ marginLeft: 15 }}>Is growing enrollments your priority?</span>
              </div>
              <button className="chat-button">
                <MessageCircle size={28} fill="white" color="white" />
                <span className="notification-dot"></span>
              </button>
            </div>
      
          </div>
        );
      };

export default Enrollymics;