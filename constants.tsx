
import { Service, BlogPost, NavLink } from './types';

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
];

export const SERVICES: Service[] = [
  {
    id: 'coding-compliance',
    title: 'Medical Coding & Compliance',
    description: 'Expert coding solutions ensuring full compliance with the latest international healthcare standards.',
    icon: 'ShieldCheck',
    details: [
      'ICD-10-CM, CPT, and HCPCS Level II Coding',
      'Regular Compliance Audits',
      'Documentation Improvement Programs',
      'Regulatory Change Management'
    ]
  },
  {
    id: 'data-analysis',
    title: 'Healthcare Data Analysis',
    description: 'Transforming raw clinical and operational data into actionable strategic insights.',
    icon: 'BarChart3',
    details: [
      'Population Health Analytics',
      'Operational Efficiency Dashboards',
      'Predictive Risk Modeling',
      'Clinical Outcome Tracking'
    ]
  },
  {
    id: 'market-research',
    title: 'Market Research',
    description: 'Deep-dive analysis into healthcare trends to help organizations stay competitive and patient-focused.',
    icon: 'Search',
    details: [
      'Competitor Benchmarking',
      'Patient Satisfaction Surveys',
      'Service Line Expansion Analysis',
      'Regional Healthcare Demographic Studies'
    ]
  },
  {
    id: 'digital-health',
    title: 'Digital Health Consulting',
    description: 'Guiding healthcare providers through digital transformation and technology integration.',
    icon: 'Stethoscope',
    details: [
      'Telehealth Infrastructure Setup',
      'EMR/EHR Optimization',
      'Interoperability Consulting',
      'Patient Engagement Technology Selection'
    ]
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Top Trends in Healthcare Administration 2026',
    excerpt: 'Explore how AI and decentralized care are reshaping the role of the modern health administrator.',
    author: 'Admin Expert',
    date: 'Oct 15, 2025',
    category: 'Trends',
    image: 'https://picsum.photos/seed/trends/800/600'
  },
  {
    id: '2',
    title: 'How Data Analytics is Transforming Hospital Operations',
    excerpt: 'Efficiency is the name of the game. Learn how dashboards are reducing wait times and improving outcomes.',
    author: 'Data Strategist',
    date: 'Nov 02, 2025',
    category: 'Technology',
    image: 'https://picsum.photos/seed/data/800/600'
  },
  {
    id: '3',
    title: 'Recruiter-Friendly Tips for Healthcare Professionals',
    excerpt: 'Stand out in the competitive healthcare management market with these key resume and portfolio strategies.',
    author: 'Career Coach',
    date: 'Dec 10, 2025',
    category: 'Career',
    image: 'https://picsum.photos/seed/career/800/600'
  }
];
