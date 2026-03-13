export const portfolio = {
  name: "Satyam Udaybhan Singh",
  title: "Building workflow systems that feel fast, clear, and enterprise-ready.",
  role: "Software Developer | Power Platform Builder | Full-Stack Developer",
  location: "Mumbai, India",
  phone: "+91 7678049134",
  email: "singhsatyam13102003@gmail.com",
  intro:
    "I design internal tools, automation flows, and product interfaces that turn dense business processes into usable software.",
  summary:
    "My work sits at the intersection of Microsoft Power Platform, modern web engineering, and secure operational design. I focus on solving messy workflow problems with cleaner systems, better visibility, and UI that helps people move faster.",
  availability: "Open to software development, platform engineering, and product-focused roles.",
  profileImage: "/profile-placeholder.svg",
  links: {
    github: "https://github.com/satyam4513",
    linkedin: "https://www.linkedin.com/in/satyam-singh-u13737/",
    email: "mailto:singhsatyam13102003@gmail.com",
  },
  stats: [
    { value: "2+", label: "Industry roles" },
    { value: "9.57", label: "MCA CGPA" },
    { value: "20+", label: "Workflow patterns built" },
  ],
  focusAreas: [
    {
      title: "Workflow Systems",
      description: "Power Apps, Power Automate, and structured approval flows for real business operations.",
    },
    {
      title: "Product Engineering",
      description: "React and Node-based applications designed for clarity, speed, and scale.",
    },
    {
      title: "Security Thinking",
      description: "IAM, audit readiness, and process design shaped by enterprise controls.",
    },
  ],
  highlightStrip: [
    "Enterprise app workflows",
    "Automation-first product thinking",
    "Security-aware implementation",
    "Fast adaptation across tools",
  ],
  experience: [
    {
      company: "Revvity",
      role: "Software Developer Intern",
      period: "Jan 2026 - Present",
      summary: "Building Power Platform and SharePoint solutions for internal operations.",
      points: [
        "Created secure role-based applications with Power Apps, Power Automate, and SharePoint Online.",
        "Shipped approval flows for timesheets and budgeting to improve visibility and turnaround time.",
        "Worked with Microsoft 365 stakeholders on automation design, Copilot Studio, and scalable process logic.",
      ],
    },
    {
      company: "eClerx India Ltd",
      role: "Identity and Access Management Analyst",
      period: "Jun 2023 - Dec 2023",
      summary: "Supported access governance and evidence preparation for security operations.",
      points: [
        "Handled IAM processes aligned with ISO 27001-oriented internal controls.",
        "Prepared audit artifacts and reporting for compliance and security reviews.",
        "Used Active Directory and supporting tools to improve access management efficiency.",
      ],
    },
  ],
  projects: [
    {
      name: "CampusLink",
      slug: "campuslink",
      category: "Platform Product",
      stack: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs"],
      description:
        "A role-based campus workspace for assignments, notifications, and faculty-student collaboration.",
      outcome: "Reduced friction in academic communication with clearer permissions and faster content delivery.",
      liveUrl: "",
      repoUrl: "",
    },
    {
      name: "SmartFin AI",
      slug: "smartfin-ai",
      category: "AI Product",
      stack: ["Streamlit", "Python", "OpenAI API", "Plotly"],
      description:
        "An AI-guided financial planning tool for budgeting, document analysis, and automated reporting.",
      outcome: "Turned complex financial inputs into tailored insights and presentation-ready reports.",
      liveUrl: "",
      repoUrl: "",
    },
  ],
  skills: {
    technical: [
      "Java",
      "Python",
      "HTML5",
      "CSS3",
      "Bootstrap",
      "JavaScript",
      "ReactJS",
      "ExpressJS",
      "MongoDB",
      "MySQL",
      "Firebase",
      "AWS",
      "GCP",
      "GitHub",
      "Postman",
      "Power Apps",
      "Power Automate",
      "SharePoint Online",
      "Dataverse",
      "Copilot Studio",
    ],
    professional: [
      "Stakeholder communication",
      "Problem structuring",
      "Fast learning",
      "Collaborative delivery",
    ],
  },
  education: [
    {
      degree: "MCA",
      institute: "Vivekanand Education Society's Institute of Technology, Mumbai",
      period: "2024 - 2026",
      score: "CGPA 9.57 / 10",
    },
    {
      degree: "BSc in Information Technology",
      institute: "Mulund College of Commerce, Mumbai",
      period: "2020 - 2023",
      score: "CGPA 9.48 / 10 | Top 5 rank",
    },
  ],
  courses: [
    "Programming in Java | IIT Kharagpur NPTEL | 2025",
    "Tata GenAI Powered Data Analytics Program by Forage | 2025",
  ],
  extras: {
    extracurriculars: ["NSS volunteer with regular participation in community service initiatives."],
    hobbies: ["Cricket", "Following the game closely"],





  },
} as const;

export type PortfolioData = typeof portfolio;
