// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import afLogo from './assets/tech_logo/afLogo.png';
import angularLogo from './assets/tech_logo/angular.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import postgreLogo from './assets/tech_logo/postgre.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import powerbiLogo from './assets/tech_logo/powerbi.svg';
import excelLogo from './assets/tech_logo/excel.svg';
import databricksLogo from './assets/tech_logo/databricks.svg';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import dartLogo from './assets/tech_logo/dartLogo.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import asLogo from './assets/tech_logo/asLogo.webp';
import figmaLogo from './assets/tech_logo/figma.png';
import blenderLogo from './assets/tech_logo/blenderLogo.png';
import csharpLogo from './assets/tech_logo/csharp.png';



import appim from './assets/work_logo/fitflexapp.jpeg';
import webim from './assets/work_logo/webaim.png';
import flightDelayImg from './assets/work_logo/flight-delay-analysis.jpg';
import zudioImg from './assets/work_logo/zudio-analytics.jpg';
import gujaratAqiImg from './assets/work_logo/gujarat-aqi.png';
import parikshaSathiImg from './assets/work_logo/parikshasathi.jpg';
import laravel from './assets/tech_logo/laravel.webp';

import scloogo from './assets/education_logo/salogo.jpeg';
import ssccslog from './assets/education_logo/ssccslog.png';

export const SkillsInfo = [
  {
    title: 'Data Analytics & BI',
    skills: [
      { name: 'Power BI', logo: powerbiLogo },
      { name: 'Excel', logo: excelLogo },
      { name: 'Databricks', logo: databricksLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'PostgreSQL', logo: postgreLogo },
    ],
  },
  {
    title: 'Databases & Languages',
    skills: [
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'Firebase', logo: firebaseLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'C-Sharp', logo: csharpLogo },
      { name: 'Dart', logo: dartLogo },
    ],
  },
  {
    title: 'Tools & Visualization',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Figma', logo: figmaLogo },
      { name: 'Blender', logo: blenderLogo },
      { name: 'After Effects', logo: afLogo },
    ],
  },
  {
    title: 'Web Foundations',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'Angular', logo: angularLogo },
      { name: 'Laravel', logo: laravel },
      { name: 'Android Studio', logo: asLogo },
    ],
  },
];

 
  // src/data/educationData.js

export const education = [
  {
    id: 1,
    school: "Shree Swaminarayan College of Computer Science (MKBU), Bhavnagar",
    degree: "B.Sc. in Information Technology (B.Sc. I.T.)",
    date: "2022 - May 2025", 
    grade: "7.0 CGPA", 
    desc: "Focused on computer science fundamentals, databases, data structures, algorithms, operating systems, and networking.",
    img: ssccslog,
  },
  {
    id: 2,
    school: "Somnath Uchchatar Madhyamik Shala", 
    degree: "HSC (Commerce)", 
    date: "2019 - 2021",
    grade: "56.14%", 
    desc: "Focused on sports and physical education.", 
    img: scloogo,
  },
  {
    id: 3,
    school: "Somnath Madhyamik Shala", 
    degree: "SSC",
    date: "2018 - 2019",
    grade: "64.17%", 
    desc: "Completed secondary education with a strong foundation in science and math.",
    img: scloogo,
  },
];


  
  export const projects = [
  {
    id: 1,
    title: "Gujarat Weather & Air Quality (AQI)",
    description: "Executive Power BI dashboard analyzing weather and US AQI across 34 districts of Gujarat using Open-Meteo hourly IST data — tracking avg AQI (98.8), peak AQI (169), PM2.5, safe hours (58.3%), region trends, and top 10 cities.",
    image: gujaratAqiImg,
    tags: ["Power BI", "Open-Meteo API", "Data Analysis", "DAX", "Dashboard"],
    github: "https://github.com/Hemangkanojiya-coll/weather-aqi-tracker",
    webapp: "",
  },
  {
    id: 2,
    title: "ParikshaSathi",
    description: "Bilingual (Gujarati & English) competitive exam prep platform for GPSC, GSSSB CCE, Talati, Police LRD/PSI, TET/TAT, and GSRTC featuring mock tests, PYQs, NCERT/GCERT tests, current affairs, and score calculator.",
    image: parikshaSathiImg,
    tags: ["Web App", "Bilingual UI", "Mock Tests", "EdTech", "Dashboard"],
    github: "https://github.com/Hemangkanojiya-coll/pariksasathi",
    webapp: "",
  },
  {
    id: 3,
    title: "Flight Delay Analysis",
    description: "Interactive Power BI dashboard analyzing 921K+ flights, delay rates (73.2%), aircraft types, delay causes, routes, and airline performance.",
    image: flightDelayImg,
    tags: ["Power BI", "Data Analysis", "DAX", "Dashboard", "Visualization"],
    github: "https://github.com/Hemangkanojiya-coll/flight-delay-analysis",
    webapp: "",
  },
  {
    id: 4,
    title: "Zudio Power BI Analytics",
    description: "End-to-end retail Power BI dashboard tracking ₹35.74L net sales across 927 stores, 41.3% gross margin, top cities, waterfall breakdown, and state-wise weekday heatmaps.",
    image: zudioImg,
    tags: ["Power BI", "Retail Analytics", "DAX", "Data Visualization", "Dashboard"],
    github: "https://github.com/Hemangkanojiya-coll/Zudio-PowerBI-Analytics",
    webapp: "",
  },
  {
    id: 5,
    title: "FitFlex - Fitness App",
    description: "A fitness tracking mobile app that allows users to follow gym routines, plan meals, and track progress using Firebase and RapidAPI.",
    image: appim,
    tags: ["Flutter", "Firebase", "RapidAPI", "UI/UX", "Firestore"],
    github: "https://github.com/Hemangkanojiya-coll?tab=repositories",  
    webapp: "https://github.com/Hemangkanojiya-coll?tab=repositories",  
  },
  {
    id: 6,
    title: "Portfolio Website",
    description: "A responsive portfolio website built using React and TailwindCSS to showcase my skills, education, and projects.",
    image: webim,
    tags: ["React", "TailwindCSS", "Vite", "JavaScript"],
    github: "https://github.com/Hemangkanojiya-coll/hk-portfolio-", 
    webapp: "",     
  },
];
