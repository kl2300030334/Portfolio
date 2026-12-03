import { FaHome, FaUser, FaFolderOpen, FaEnvelopeOpen } from 'react-icons/fa';
import { RiBriefcase4Fill, RiGraduationCapFill } from 'react-icons/ri';

import skillsImg1 from './assets/html-logo.svg';
import skillsImg2 from './assets/css-logo.svg';
import skillsImg3 from './assets/javascript-logo.svg';
import skillsImg4 from './assets/react-logo.svg';
import skillsImg5 from './assets/Spring.png';
import skillsImg6 from './assets/figma-logo.svg';
import skillsImg7 from './assets/sketch-logo.svg';
import skillsImg8 from './assets/adobe-xd-logo.svg';
import skillsImg9 from './assets/adobe-photoshop-logo.svg';
import skillsImg10 from './assets/sql.png';
import skillsImg11 from './assets/skillimg11.jpg';
import skillsImg12 from './assets/skillimg12.png';

import projectImg1 from './assets/project-1.png';
import projectImg2 from './assets/project-2.png';
import projectImg3 from './assets/project-3.png';
import projectImg4 from './assets/project-4.png';
import projectImg5 from './assets/project-6.jpg';

import Theme1 from './assets/red.png';
import Theme2 from './assets/blueviolet.png';
import Theme3 from './assets/blue.png';
import Theme4 from './assets/magenta.png';
import Theme5 from './assets/yellowgreen.png';
import Theme6 from './assets/orange.png';
import Theme7 from './assets/yellow.png';


export const links = [
  {
    name: 'Home',
    icon: <FaHome className='nav-icon' />,
    path: '/',
  },

  {
    name: 'About',
    icon: <FaUser className='nav-icon' />,
    path: '/about',
  },

  {
    name: 'Portfolio',
    icon: <FaFolderOpen className='nav-icon' />,
    path: '/portfolio',
  },

  {
    name: 'Contact',
    icon: <FaEnvelopeOpen className='nav-icon' />,
    path: '/contact',
  },
];


export const personalInfo = [
  {
    title: 'First Name : ',
    description: 'Kolliseti',
  },

  {
    title: 'Last Name : ',
    description: 'Sai Krishna',
  },

  {
    title: 'Age : ',
    description: '20 Years',
  },

  {
    title: 'Nationality : ',
    description: 'Indian',
  },


  {
    title: 'Address : ',
    description: 'Bandarupalli,Guntur',
  },

  {
    title: 'Phone : ',
    description: '+91 8341145777',
  },

  {
    title: 'Email : ',
    description: '2300030334cseelge@gmail.com',
  },

  

  {
    title: 'Langages : ',
    description: 'Telugu, English',
  },
];

export const stats = [
  {
    no: '1+',
    title: 'Years of <br /> Experience',
  },

  {
    no: '4+',
    title: 'Completed <br /> Projects',
  },

  {
    no: '3+',
    title: 'Global <br /> Certificatons',
  },

  {
    no: '3+',
    title: ' Virtual <br /> Internships',
  },
];

export const skill = [
  {
    id: 1,
    img: skillsImg1,
    title: 'HTML',
    level: 'Intermediate',
    category: 'developer',
  },

  {
    id: 2,
    img: skillsImg2,
    title: 'CSS',
    level: 'Advanced',
    category: 'developer',
  },

  {
    id: 3,
    img: skillsImg3,
    title: 'JavaScript',
    level: 'Intermediate',
    category: 'developer',
  },

  {
    id: 4,
    img: skillsImg4,
    title: 'React',
    level: 'Basic',
    category: 'developer',
  },

 

  {
    id: 6,
    img: skillsImg6,
    title: 'Figma',
    level: 'Advanced',
    category: 'designer',
  },

  {
    id: 7,
    img: skillsImg7,
    title: 'Sketch',
    level: 'Basic',
    category: 'designer',
  },

  {
    id: 8,
    img: skillsImg8,
    title: 'Adobe XD',
    level: 'Intermediate',
    category: 'designer',
  },

  {
    id: 9,
    img: skillsImg9,
    title: 'Photoshop',
    level: 'Intermediate',
    category: 'designer',
  },


];


export const resume = [
  {
    id: 1,
    category: 'experience',
    icon: <RiBriefcase4Fill />,
    year: '2024',
    title: 'CiSCO <span> Virtual Internship</span>',
    desc: 'Completed 18 virtual labs and 30+ hours of hands-on networking practice using Cisco Packet Tracer. ',
  },

  {
    id: 2,
    category: 'experience',
    icon: <RiBriefcase4Fill />,
    year: '2025',
    title: 'GOOGLE AIML <span> Virtual Internship</span>',
    desc: ' Certified 8-week virtual internship focused on Artificial Intelligence and Machine Learning (GCP). ',
  },

  {
    id: 3,
    category: 'experience',
    icon: <RiBriefcase4Fill />,
    year: '2025',
    title: 'HACKTHON<span> Sentiment Analysis for Stock Market Prediction</span>',
    desc: 'Worked as a team lead and deployed models to correlate public news sentiment with market movements. Applied text preprocessing, feature extraction , and supervised classification techniques.',
  },

  {
    id: 4,
    category: 'education',
    icon: <RiGraduationCapFill />,
    year: '2023 - 2027',
    title: 'Bachelors Degree <span> KL University </span>',
    desc: 'Pursuing B.Tech in Computer Science and Engineering with a specialization in Social and digital media analytics. Expected graduation in 2027.',
  },

  {
    id: 5,
    category: 'education',
    icon: <RiGraduationCapFill />,
    year: '2021 - 2023',
    title: 'Intermediate Education <span> Sri Chaitanya junior college</span>',
    desc:' Completed Intermediate education with a focus on Mathematics, Physics, and Chemistry. Achieved a score of 91%.',
  },

  {
    id: 6,
    category: 'education',
    icon: <RiGraduationCapFill />,
    year: '2021',
    title: 'Secondary Education <span> Sri Chaitanya Techno School </span>',
   
  },
];

export const portfolio = [
  {
    id: 1,
    img: projectImg1,
    title: 'Cryptoplace Website',
    description:
      'cryptocurrency price-tracking website displays price updates for 100+ cryptocurrencies in real time. ',
    skills: [skillsImg4],
    link: 'https://crypto-place-app.netlify.app/',
  },

  {
    id: 2,
    img: projectImg2,
    title: 'Food Delivery Application',
    description:
      'A food delivery web application that allows users to order food from various restaurants and track their deliveries in real-time.',
    skills: [skillsImg4,skillsImg11,skillsImg3],
    link: 'https://food-del-frontend-pvg3.onrender.com/',
  },

  {
    id: 3,
    img: projectImg3,
    title: 'Tic-Tac-Toe Game',
    description:
      'A simple Tic-Tac-Toe game built with HTML and CSS.',
    skills: [skillsImg1, skillsImg2],
    link: 'https://tic-tac-toe-appli.netlify.app/',
  },

  {
    id: 4,
    img: projectImg4,
    title: 'Imagify - Text to image generator',
    description:
      'Generate text to image in seconds ',
    skills: [skillsImg4,skillsImg11,skillsImg3],
    link: 'https://imagifyfront.onrender.com',
  },

  {
    id: 5,
    img: projectImg5,
    title: 'Stock news sentiment analysis',
    description:
      ' Analyzes the sentiment of news articles related to the stock market to predict stock price movements.',
    skills: [skillsImg12],
    link: 'https://stocksentiment333.streamlit.app/',
  },
];

export const themes = [
  {
    img: Theme1,
    hue: '4',
  },

  {
    img: Theme2,
    hue: '271',
  },

  {
    img: Theme3,
    hue: '225',
  },

  {
    img: Theme4,
    hue: '339',
  },

  {
    img: Theme5,
    hue: '80',
  },

  {
    img: Theme6,
    hue: '19',
  },

  {
    img: Theme7,
    hue: '42',
  },
];
