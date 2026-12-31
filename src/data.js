// All page content. Source: resume PDF and GitHub profile README.
export const resume = "/My_main_Resume.pdf";
export const email = "kishalaylahiri@gmail.com";

export const nav = [
  ["about", "about"],
  ["experience", "experience"],
  ["projects", "projects"],
  ["stack", "stack"],
  ["education", "education"],
  ["contact", "contact"],
];

export const socials = [
  { name: "GitHub", icon: "Git", href: "https://github.com/Kishalay15" },
  { name: "LinkedIn", icon: "linkedin", href: "https://linkedin.com/in/kishalay-lahiri-5b1366265" },
  { name: "Email", icon: "email", href: `mailto:${email}` },
  { name: "LeetCode", icon: "leetcode", href: "https://www.leetcode.com/kishalay_lahiri" },
  { name: "Twitter", icon: "twitter", href: "https://twitter.com/the_watcher1504" },
  { name: "Instagram", icon: "instagram", href: "https://instagram.com/the_survived_dinosaur" },
];

export const experience = [
  {
    role: "Full Stack Developer Intern",
    org: "Lit Amor",
    when: "Jul 2025 – Sep 2025",
    points: [
      "Team lead for building core features of an upcoming dating-based social media platform.",
      "Implemented the XP earning metrics and logic for single users, and developed the chat feature.",
      "Integrated the features built by my team and co-workers into the combined main app.",
    ],
  },
  {
    role: "Web Development Contributor",
    org: "GirlScript",
    when: "May 2024 – Aug 2024",
    points: [
      "Learned from real-world experience using HTML, CSS and JavaScript.",
      "Integrated third-party APIs for data exchange between the frontend and back-end systems.",
    ],
  },
];

export const projects = [
  {
    name: "HealthDekho",
    kind: "Insurance management system, Accenture internship capstone",
    text: "Full-stack insurance platform with secure login, a policy dashboard, AI policy recommendations via Spring AI and Amazon Bedrock (validated and audited), and policy registration with server-calculated premium schedules. 70 automated tests with 92% line coverage, deployed on AWS Elastic Beanstalk with RDS and Secrets Manager.",
    tech: ["Java 21", "Spring Boot", "Spring Security", "JPA", "PostgreSQL", "React", "JUnit 5", "MockMvc", "Mockito", "AWS"],
  },
  {
    name: "Notey",
    kind: "Note-taking app",
    text: "Lightweight, responsive notes stored in localStorage, with markdown and rich text writing. Can be installed as an application.",
    tech: ["React", "TypeScript"],
    link: ["try it", "https://notes-self-one.vercel.app/"],
  },
  {
    name: "Blogging Application",
    kind: "Blog platform",
    text: "View posts, make an account, create blogs and comment on other people's blogs.",
    tech: ["Spring Boot", "React"],
    link: ["source", "https://github.com/Kishalay15/spring-boot-blog"],
  },
];

export const stack = [
  ["frontend/", ["React", "TypeScript", "Tailwind"]],
  ["backend/", ["Node.js", "Java", "Spring", "Python", "Rust"]],
  ["data-tools/", ["MongoDB", "MySQL", "PostgreSQL", "Firebase", "Git"]],
];
export const alsoUsing = ["SQL", "Spring AI", "AWS"];

export const education = [
  { title: "B.Tech in Computer Science", place: "Kalinga Institute of Industrial Technology, Bhubaneswar", when: "2026", score: "CGPA 8.14" },
  { title: "Higher Secondary", place: "Bharatiya Vidya Bhavan, Salt Lake", when: "2022", score: "82%" },
];

export const activities = [
  "Hackentine Hackathon 2025 (Pair with Code): reached the semi-finals with my team.",
  "Keploy fellowship: CI/CD pipelines, writing test cases, and pushing an application to its limits to find bugs and improvements.",
];
