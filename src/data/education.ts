export interface Milestone {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  color: string;
  icon: string;
}

export const milestones: Milestone[] = [
  {
    id: "school",
    year: "2018",
    title: "12th Science",
    subtitle: "The Bombay Suburban Grain Dealers Junior College",
    color: "#ffc531",
    icon: "GraduationCap",
  },
  {
    id: "btech",
    year: "2022",
    title: "B.Tech in Computer Science and Engineering",
    subtitle: "Bhopal University, CGPA 8.00",
    color: "#12b3a4",
    icon: "BookOpen",
  },
  {
    id: "certs",
    year: "2026",
    title: "Certifications",
    subtitle:
      "Oracle Certified Foundations Associate: Agentic AI, Java Full Stack Developer (GUVI), Data Science (Udemy), HackerRank SQL (Basic and Advanced)",
    color: "#6b5be6",
    icon: "Award",
  },
  {
    id: "next",
    year: "Next",
    title: "Next: SDE Role",
    subtitle: "Seeking a full-stack or frontend software engineering position.",
    color: "#ff5b57",
    icon: "Rocket",
  },
];
