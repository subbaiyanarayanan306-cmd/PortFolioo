// Edit this file to update your portfolio content.
// Replace every REPLACE-ME value before publishing.

export const profile = {
  name: "Subbaiya N",
  roles: [
    "MERN Stack Developer",
    "React.js Developer",
    "Node.js & Express Developer",
  ],
  location: "Tamil Nadu, India",
  email: "subbujunaseelan@gmail.com",
  phone: "+91 7708481258",
  whatsapp: "https://wa.me/7708481258",
  linkedin: "https://www.linkedin.com/in/subbaiya/recent-activity/all/",
  github: "https://github.com/repos",
  resume: "/Subbaiya_N_Resume.pdf",
  intro:
    "I build fast, responsive web applications with React, Node.js, Express and MongoDB. I started by building WordPress sites for clients and now focus on full-stack MERN development.",

  about: [
    "I'm a passionate MERN Stack Developer with 2+ years of experience in developing modern, responsive, and user-friendly web applications.",
    "I specialize in MongoDB, Express.js, React.js, and Node.js, with hands-on experience building RESTful APIs, dynamic user interfaces, database integrations, and full-stack applications.",
    "I've successfully developed 15+ projects, gaining practical experience in frontend development, backend development, authentication, CRUD operations, and deployment.",
    "I'm passionate about solving real-world problems, writing clean and maintainable code, and continuously improving my technical skills.",
    "I'm looking for opportunities as a MERN Stack Developer or React.js Developer where I can contribute my skills and build impactful digital products.",
  ],

  education:
    "B.Tech, Information Technology, Hindusthan University (2019 - 2023), CGPA 7.5",
};

export const stats = [
  { value: 2, suffix: "+", label: "Years of experience" },
  { value: 15, suffix: "+", label: "Projects built in training" },
  { value: 3, suffix: "", label: "Client websites delivered" },
  { value: 4, suffix: "", label: "Featured full-stack apps" },
];

export const skillGroups = [
  {
    title: "Frontend",
    icon: "FiLayout",
    items: [
      "React.js",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "Bootstrap",
      "HTML5",
      "CSS3",
    ],
  },
  {
    title: "Backend",
    icon: "FiServer",
    items: ["Node.js", "Express.js", "REST APIs", "Socket.IO basics", "Axios"],
  },
  { title: "Database", icon: "FiDatabase", items: ["MongoDB", "SQL"] },
  {
    title: "Tools & AI",
    icon: "FiTool",
    items: [
      "Git",
      "GitHub",
      "Docker",
      "Firebase",
      "WordPress",
      "Prompt Engineering",
      "OpenAI API",
    ],
  },
];

export const experience = [
  {
    role: "Web Developer",
    org: "ItCoordinates",
    period: "Jan 2024 - Aug 2026",
    points: [
      "Built responsive WordPress websites for 3 clients: 2 e-commerce sites and 1 learning platform.",
      "Delivered Amira Trading, a jewelry e-commerce website, in 3 months.",
      "Developed Jems, a student learning platform, in 2 months.",
      "Delivered National Computers, an electronics e-commerce website, in 2 months.",
    ],
  },
  {
    role: "MERN Stack Developer Training",
    org: "Error Makes Clever (EMC)",
    period: "Apr - Aug 2026",
    points: [
      "Completed 15+ projects covering React, Node.js, Express.js and MongoDB.",
      "Built full-stack e-commerce, bulk email and admin form applications.",
    ],
  },
  {
    role: "B.Tech, Information Technology",
    org: "Hindusthan University, Coimbatore",
    period: "2019 - 2023",
    points: ["CGPA 7.5 / 10"],
  },
];

// category: "personal" = built on my own, "bootcamp" = built during EMC training.
// Never present bootcamp projects as paid client work.
export const projects = [
  {
    slug: "job-tracker",
    name: "Job Tracker Application",
    category: "personal",
    type: "Personal project",
    image: "",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    summary:
      "A full-stack job tracker for managing applications with login, signup, CRUD and CSV import.",
    features: [
      "Login and signup with JWT authentication",
      "Create, view, update and delete job records",
      "Upload CSV files of job records and store them in MongoDB",
      "Search by name or role and remove duplicate records",
    ],
    contribution:
      "Built the React frontend and Express REST APIs, connected them to MongoDB, and deployed the frontend on Vercel and the backend on Render.",
    github: "https://github.com/subbaiyanarayanan306-cmd/JobTrackerApplication.git",
    live: "https://job-tracker-application-xv22.vercel.app/",
  },
  {
    slug: "emc-online-shop",
    name: "EMC Online Shop",
    category: "bootcamp",
    type: "Bootcamp project (Error Makes Clever)",
    image: "",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    summary:
      "An e-commerce store with product listing, cart, authentication and order management.",
    features: [
      "Product listing",
      "Shopping cart",
      "User authentication",
      "Order management",
    ],
    contribution: "REPLACE-ME: describe what you built in this project.",
    github: "https://github.com/subbaiyanarayanan306-cmd/E-commerce-EMC-shop-final-project-.git",
    live: "https://e-commerce-emc-shop-final-project.vercel.app/",
  },
  {
    slug: "bulk-mail-sender",
    name: "Bulk Mail Sender",
    category: "bootcamp",
    type: "Bootcamp project (Error Makes Clever)",
    image: "",
    stack: ["React.js", "Node.js", "Express.js"],
    summary:
      "A tool for sending email to many recipients from a React interface and an Express API.",
    features: [
      "Email sending",
      "Backend API integration",
      "Bulk email management",
    ],
    contribution: "REPLACE-ME: describe what you built in this project.",
    github: "https://github.com/subbaiyanarayanan306-cmd/Bulk-Mail.git",
    live: "https://bulk-mail-steel-delta.vercel.app/",
  },
  {
    slug: "dynamic-form-builder",
    name: "Dynamic Form Builder",
    category: "bootcamp",
    type: "Bootcamp project (Error Makes Clever)",
    image: "",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    summary: "An admin tool for creating forms and collecting submissions.",
    features: [
      "Admin authentication",
      "Form creation",
      "CRUD operations",
      "Form submissions",
    ],
    contribution: "REPLACE-ME: describe what you built in this project.",
    github: "https://github.com/subbaiyanarayanan306-cmd/Dynamic-Form-Builder-Scalable-Form-Submission-System.git",
    live: "https://dynamic-form-builder-scalable.vercel.app/",
  },
];

export const services = [
  {
    name: "Business website",
    icon: "FiBriefcase",
    desc: "A company profile site that explains what you do and makes it easy to get in touch.",
  },
  {
    name: "Restaurant website",
    icon: "FiCoffee",
    desc: "Menu, table booking and online food ordering in one place.",
  },
  {
    name: "E-commerce website",
    icon: "FiShoppingBag",
    desc: "Products, cart, checkout and order tracking.",
  },
  {
    name: "Admin dashboard",
    icon: "FiBarChart2",
    desc: "Manage data, users and reports from one secure panel.",
  },
  {
    name: "Portfolio website",
    icon: "FiUser",
    desc: "A personal or company portfolio that shows your work.",
  },
  {
    name: "API development",
    icon: "FiCode",
    desc: "REST APIs and third-party integrations, documented and tested.",
  },
  {
    name: "Website maintenance",
    icon: "FiTool",
    desc: "Bug fixes, performance work and ongoing improvements.",
  },
  {
    name: "Full-stack application",
    icon: "FiLayers",
    desc: "React, Node.js and MongoDB applications built end to end.",
  },
];
