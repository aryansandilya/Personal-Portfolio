import { Skill, Project, Experience, GithubStats } from './types';

export const personalInfo = {
  name: "ARYAN SANDILYA",
  role: "Full-Stack Developer",
  tagline: "I build fast, reliable web apps that connect users and streamline real-world experiences.",
  shortBio: "I am a passionate Full-Stack Developer specializing in crafting high-performance web applications using React, Node.js, and Python. I thrive on translating complex requirements into highly polished, intuitive digital products—from client-facing restaurant platforms to critical medical communication systems.",
  location: "India / Remote",
  email: "aryan45sandilya@gmail.com",
  github: "aryan45sandilya",
  linkedin: "https://www.linkedin.com/in/aryan-sandilya-",
  resumeUrl: "#", // Direct download triggers standard dummy click
  avatarUrl: "https://i.postimg.cc/ncQ0KPBZ/IMG-20260620-WA0097.png", // Real user portrait
};

export const skills: Skill[] = [
  // Languages
  { name: "TypeScript", category: "languages", icon: "Code2", level: 90 },
  { name: "Python", category: "languages", icon: "Terminal", level: 85 },
  { name: "JavaScript", category: "languages", icon: "Code", level: 95 },
  { name: "HTML5 & CSS3", category: "languages", icon: "FileCode", level: 95 },
  
  // Frontend
  { name: "React", category: "frontend", icon: "Atom", level: 92 },
  { name: "Tailwind CSS", category: "frontend", icon: "Palette", level: 95 },
  { name: "Redux Toolkit", category: "frontend", icon: "Cpu", level: 80 },
  { name: "Next.js", category: "frontend", icon: "Layers", level: 82 },

  // Backend
  { name: "Node.js & Express", category: "backend", icon: "Server", level: 88 },
  { name: "Django / Flask", category: "backend", icon: "Flame", level: 85 },
  { name: "PostgreSQL", category: "backend", icon: "Database", level: 80 },
  { name: "MongoDB", category: "backend", icon: "Database", level: 78 },

  // Tools & Platforms
  { name: "Git & GitHub", category: "tools", icon: "GitBranch", level: 92 },
  { name: "Docker", category: "tools", icon: "Container", level: 70 },
  { name: "Vercel & Render", category: "tools", icon: "Cloud", level: 88 },
  { name: "Linux / Bash", category: "tools", icon: "Terminal", level: 82 },
];

export const projects: Project[] = [
  {
    id: "interviewai",
    title: "InterviewAi",
    description: "An intelligent AI-powered interview preparation platform featuring automated dynamic mock interviews, real-time feedback, and behavioral assessments.",
    longDescription: "An advanced technical and behavioral mock interview workspace. Designed to revolutionize tech recruitment preparation, the platform leverages large language models to evaluate live candidates, provide instantaneous corrective feedback on code design and communication, and track readiness analytics on a fully interactive user dashboard.",
    tech: ["React", "Vite", "Tailwind CSS", "Gemini API", "Node.js", "Express", "Framer Motion"],
    liveUrl: "https://interviewai-platform-new.vercel.app/",
    githubUrl: "https://github.com/aryan45sandilya/interviewai-platform",
    image: "from-blue-600 via-indigo-600 to-violet-600",
    featured: true,
  },
  {
    id: "champaran-jayka",
    title: "Champaran-Jayka",
    description: "A premium, animated web platform for a authentic regional culinary restaurant client, featuring a fluid menu explorer and interactive reservation options.",
    longDescription: "A highly custom restaurant platform designed for a restaurant. Developed with precise mobile-first user experience, custom interactive transitions, a digital menu organizer with category filtering, and direct contact hooks to elevate their brand authority and drive online inquiries.",
    tech: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Lucide Icons"],
    liveUrl: "https://champaran-jayka.vercel.app/",
    githubUrl: "https://github.com/aryan45sandilya/champaran-jayka", // standard match
    image: "from-amber-600 via-orange-500 to-red-600",
    featured: true,
  },
  {
    id: "eventhub",
    title: "EventHub",
    description: "A comprehensive event planning, registration, and discovery application hosting multi-tier bookings and event tracking metrics.",
    longDescription: "A robust event discovery and management engine designed to seamlessly manage event creation, ticket allocations, and user RSVPs. Powered by a python-based backend, utilizing optimized database queries for responsive dashboard analytics and event scheduling calendars.",
    tech: ["Python", "Django", "Tailwind CSS", "SQLite/PostgreSQL", "JavaScript"],
    liveUrl: "https://aryan45sandilya.pythonanywhere.com/",
    githubUrl: "https://github.com/aryan45sandilya/EventHub",
    image: "from-violet-600 via-purple-600 to-indigo-600",
    featured: true,
  },
  {
    id: "emergencylink",
    title: "EmergencyLink",
    description: "A life-saving digital gateway designed to connect individuals in distress with nearby medical contacts and security forces in real time.",
    longDescription: "A high-performance critical response application built to provide instantaneous links to public safety, ambulance dispatched operations, and personal trusted contacts. Implements high accessibility requirements and instant tap distress capabilities optimized for low-bandwidth scenarios.",
    tech: ["React", "Node.js", "Express", "Tailwind CSS", "Render hosting"],
    liveUrl: "https://emergencylink.onrender.com/",
    githubUrl: "https://github.com/aryan45sandilya/emergencylink",
    image: "from-red-600 via-rose-500 to-orange-500",
    featured: true,
  },
];

export const experiences: Experience[] = [
  {
    id: "cris-trainee",
    role: "Practical Trainee",
    company: "CRIS (Centre for Railway Information Systems), Ministry of Railways, Government of India",
    period: "Practical Training Period",
    description: [
      "Successfully completed practical training at CRIS, where I worked on the project \"GIS Interfaces using REST APIs and JSON.\"",
      "Gained hands-on experience in designing and integrating RESTful APIs and processing structured JSON data.",
      "Implemented GIS-based interfaces within large-scale, enterprise government information systems.",
      "Strengthened understanding of enterprise software development, API integration, and real-world system architecture while working in a professional, collaborative environment."
    ],
    tech: ["REST APIs", "JSON", "GIS Interfaces", "Enterprise Architecture", "API Design", "System Integration"]
  }
];

export const githubStatsPlaceholder: GithubStats = {
  username: "aryan45sandilya",
  reposCount: 18,
  starsCount: 14,
  contributionsThisYear: 512,
  topLanguages: [
    { name: "JavaScript / TypeScript", percentage: 55, color: "#f1e05a" },
    { name: "Python", percentage: 30, color: "#3572A5" },
    { name: "HTML & CSS", percentage: 15, color: "#e34c26" },
  ]
};
