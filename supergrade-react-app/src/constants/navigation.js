import React from 'react';
import { Link } from 'react-router-dom';

export const NAV_MENUS = [
  {
    label: 'Product',
    groups: [
      {
        title: 'Overview',
        items: ['A comprehensive suite for your entire enrolment journey', 'Admission Management Software']
      },
      {
        title: 'Education CRM',
        items: [ 
          <Link key="lead" to="/LeadManagement" className="">Lead Management</Link>,
          'Lead Nurturing',
          <Link key="campaign" to="/Campaign-Management" className="">Campaign Management</Link>,
          < Link key="marketing" to="/MarketingAutomation" className="">Marketing Automation</Link>,
          <Link key="user" to="/user-management" className="">User Management</Link>,
          'Publisher Panel',
          <Link key="strategic" to="/Strategic" className=""> Strategic Remarketing</Link>,
          'WhatsApp Business API',
          'Opportunity Manager'
        ]
      },
      {
        title: 'Application Automation',
        items: [
          'Advanced Form Builder',
          <Link key="appmanager" to="/ApplicationManager" className=""> Application Manager</Link>,
          'Application Reports & Analytics',
          'Payment Manager',
          <Link key="admission" to="/admission" className=''>Student Admission Portal</Link>,
          <Link key="query" to="/Querrymanagement" className=""> Query Management System</Link>
        ]
      },
      {
        title: 'Post Application Automation',
        items: [
          'GD-WAT & PI Planning',
          'Shortlist & Merit List',
          'Online Scoring and Evaluation',
          'DocVerify',
          'Exam Vendor Integration',
          'Result Declaration'
        ]
      },
      {
        title: 'Modern Engagement Tools',
        items: ['Echo', 'Zing', 'Supergrad Amplify', 'Niaa - The Education Chatbot']
      },
      {
        title: 'Fee Payments, Simplified',
        items: ['Education Payment Cloud', 'Supergrad Loan Connect']
      },
      {
        title: 'Additional',
        items: [
          'DEB-Compliant Software',
          'Reports & Analytics',
          'METS',
          'Dynamic Activity',
          'Mobile App',
          'Extensions',
          'Calendar Pro'
        ]
      }
    ]
  },
  {
    label: 'Solutions',
    groups: [
      {
        title: 'For Industries',
        items: [
          <Link key="edtech" to="/EdTech">EdTech</Link>,
          <Link key="coaching" to="/Coaching">Coaching & Training Institutes</Link>,
          'K-12 Schools',
          <Link key="preschool" to="/Preschool-CRM">Preschools & Playschools</Link>,
          <Link key="online" to="/OnlineDegree-Page" className=""> Online Degree Programmes</Link>,
          <Link key="higher" to="/HigherEducation" className=''> Higher Education</Link> ,
          'Study Abroad Consultants',
          'Channel Partners'
        ]
      },
      {
        title: 'For Department',
        items: [
          <Link key="team" to="/Team">Management Teams</Link>,
          <Link key="edu-team" to="/Education-Team">Admission Teams</Link>,
          'Sales Teams',
          <Link key="marketing" to="/MarketingTeam">Marketing Teams</Link>,
          <Link key="finance" to="/Finance-Team">Finance Teams</Link>,
          <Link key="it-team" to="/ITTeam">IT Teams</Link>
        ]
      },
      {
        title: 'For Process',
        items: [
          'Admission Management Software',
          'Virtual Post Application Platform',
          'Admissions On The Go',
          'Student Verification',
          '360 Communication'
        ]
      }
    ]
  },
  {
    label: 'Community',
    groups: [
      {
        title: 'Explore - Learn - Achieve',
        items: [
          'Founders Table - Intimate gatherings',
          'The Education Circuit - Podcast series',
          'Supergrad AI Labs - Free AI tools',
          'insights - Bleeding Edge Ebooks',
          <Link key="illuminate" to="/Illuminate">illuminate - Knowledge Sharing Series</Link>,
          'Roots - Staying Connected',
          <Link key="enrollymics" to="/Enrollymics">Enrollymics - Earn Industry Certifications</Link>,
          'Evolve - Exclusive User Conference'
        ]
      }
    ]
  },
  {
    label: 'Resources',
    groups: [
      {
        title: 'Resources',
        items: [
          'Developer Portal - Build Custom Solutions',
          <Link key="support" to="/supportcenter" className="">Support Center - Your Go-To Help Desk</Link>,
          <Link key="security" to="/Security">Security & Compliance - Upholding trust and confidence</Link>
        ]
      }
    ]
  },
  {
    label: 'Company',
    groups: [
      {
        title: 'Company',
        items: [
          'Our Partners - Clients who trust us',
          'Media Kit - Comprehensive Brand Assets',
          'Career - Browse through opportunities',
          'About Us - How it all started',
          'Success Stories - Why Partners choose us',
          <Link key="contact" to="/ContactUs" className="">Contact Us - Get in touch</Link>
        ]
      }
    ]
  }
];
