export const PROFILE = {
  first: "Madhumitha",
  last: "Perananthan",
  full: "Madhumitha Perananthan",
  initials: "MP",
  photo:
    "https://customer-assets-v7afamib.emergentagent.net/job_resume-portfolio-474--2yferuyq/artifacts/e01c3683ef06bb69_WhatsApp%20Image%202026-12-10%20at%2010.56.17.jpeg",
  email: "madhumithaperananthan@gmail.com",
  github: "https://github.com/madhumithaperananthan-code",
  linkedin: "https://www.linkedin.com/in/madhumitha-perananthan-8016b23b6/",
  resume:
    "https://customer-assets-jt897jd0.emergentagent.net/job_c950021c-fc35-44de-b466-eca2b823ad9e/artifacts/f1047fa64c4f5100_Madhumitha_P%20%281%29.pdf",
};

export const NAV = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const RECORD = [
  ["Name", "Madhumitha Perananthan"],
  ["Institution", "KPR Institute of Engineering and Technology"],
  ["Program", "B.E. Computer Science Engineering"],
  ["CGPA", "8.09 · Expected 01/2028"],
  ["Location", "Coimbatore, Tamil Nadu, India"],
  ["Interests", "Legal Tech, Safety Systems, Social-Good AI"],
];

export const PROJECTS = [
  {
    id: "civica",
    name: "Civica AI",
    desc: "AI legal rights awareness platform answering natural-language queries, with a Rights Library, Legal Aid Finder, Law Navigator and Penalty Estimator.",
    size: 168,
    glow: "rgba(214, 170, 82, .45)",
    fallback: "#b48a3c",
  },
  {
    id: "aacdee",
    name: "AACDEE",
    desc: "Autonomous Adaptive Cyber Defense Evolution Engine: a cyber defense evolution engine built for freelancers.",
    size: 146,
    glow: "rgba(46, 204, 133, .45)",
    fallback: "#0f5a3c",
  },
  {
    id: "chrono",
    name: "Chronovision",
    desc: "Multistream video intelligence with conversational querying.",
    size: 156,
    glow: "rgba(150, 120, 255, .5)",
    fallback: "#4b3aa8",
  },
  {
    id: "ally",
    name: "Everyday Ally",
    desc: "A unified AI ecosystem merging Medical AI, Public Services AI, Street Smart AI and Civica AI.",
    size: 150,
    glow: "rgba(90, 200, 255, .5)",
    fallback: "#1b6fa8",
  },
  {
    id: "naivara",
    name: "Naivara",
    desc: "A freelancing website for scambaiters that enables scambaiting as a freelancing service.",
    size: 138,
    glow: "rgba(238, 98, 70, .5)",
    fallback: "#a8341f",
  },
];

export const ACHIEVEMENTS = [
  { name: "Project Presentation · PSG Technology", desc: "Winner of the project presentation event at PSG Technology, Coimbatore.", fmt: "Winner", sig: 100, patch: "winner" },
  { name: "Project Presentation · Kongu Engineering College", desc: "Winner of the project presentation event at Kongu Engineering College, Coimbatore.", fmt: "Winner", sig: 100, patch: "winner" },
  { name: "HACKNEX'26 · Karunya University", desc: "Finalist in the HACKNEX'26 24-hour hackathon at Karunya University, Coimbatore.", fmt: "Finalist", sig: 86, patch: "finalist" },
  { name: "Technosummit'26 · Sathyabama Institute", desc: "Participated in the Technosummit'26 24-hour hackathon at Sathyabama Institute of Science and Technology, Chennai.", fmt: "24H", sig: 68, patch: "hack" },
  { name: "DevSpark Hackathon", desc: "Participated in the DevSpark 24-hour hackathon.", fmt: "24H", sig: 64, patch: "hack" },
  { name: "Code-a-thon · Ramakrishna College", desc: "Participated in the Code-a-thon at Ramakrishna College (2024).", fmt: "2024", sig: 58, patch: "code" },
  { name: "Code-a-thon · CIT Coimbatore", desc: "Participated in the Code-a-thon at CIT, Coimbatore.", fmt: "Code", sig: 54, patch: "code" },
];

// constellation entries, grouped by which formation shows them
export const ROLES = [
  { org: "QPay India Pvt. Ltd.", role: "Artificial Intelligence Intern", when: "Dec 2025 – Jan 2026" },
  { org: "PSG Technology", role: "Winner, Project Presentation", when: "Coimbatore" },
  { org: "Kongu Engineering College", role: "Winner, Project Presentation", when: "Coimbatore" },
  { org: "HACKNEX'26 · Karunya University", role: "Finalist, 24-Hour Hackathon", when: "2026" },
];

export const HACKATHONS = [
  { org: "Technosummit'26 · Sathyabama Institute", role: "Participant, 24-Hour Hackathon", when: "Chennai" },
  { org: "DevSpark Hackathon", role: "Participant, 24-Hour Hackathon", when: "24 Hours" },
  { org: "Ramakrishna College", role: "Participant, Code-a-thon", when: "2024" },
  { org: "CIT, Coimbatore", role: "Participant, Code-a-thon", when: "Coimbatore" },
];

export const CERTS = [
  { org: "Red Hat · North Star", role: "Red Hat Certified System Administrator (RHCSA)", when: "Dec 2025 · Global Certification", polaris: true,
    link: "https://customer-assets-v7afamib.emergentagent.net/job_resume-portfolio-474--2yferuyq/artifacts/1b5f4df477b3cff8_RHTProfessionalCertification20261210-20-u6agix.pdf" },
];

export const SKILL_CATS = [
  { id: "languages", label: "Languages", color: "#8fcaff" },
  { id: "ai", label: "AI & Integration", color: "#b39dff" },
  { id: "web", label: "Data & Design", color: "#6ee7d5" },
  { id: "pro", label: "Professional", color: "#ffc98f" },
];

export const SKILLS = [
  { t: "Python", c: "languages", w: 3 },
  { t: "Java", c: "languages", w: 3 },
  { t: "SQL", c: "languages", w: 2 },
  { t: "HTML", c: "languages", w: 2 },
  { t: "Prompt Engineering", c: "ai", w: 3 },
  { t: "OpenRouter API integration", c: "ai", w: 3 },
  { t: "OCR", c: "ai", w: 2 },
  { t: "MongoDB", c: "web", w: 3 },
  { t: "UI/UX", c: "web", w: 3 },
  { t: "Public Presentation Skills", c: "pro", w: 2 },
  { t: "Social Impact-Oriented Development", c: "pro", w: 2 },
];

export const MARQUEE = [
  "Legal Tech",
  "Safety Systems",
  "Social-Good AI",
  "Full-Stack Development",
  "AI-Powered Applications",
];
