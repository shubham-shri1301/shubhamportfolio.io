export interface Job {
  id: string;
  company: string;
  role: string;
  period: string;
  color: string;
  bullets: string[];
}

export const jobs: Job[] = [
  {
    id: "nexius",
    company: "Nexius Tech",
    role: "Full Stack Developer",
    period: "2023 - Present",
    color: "#12b3a4",
    bullets: [
      "Built and shipped 3 production web apps serving 10K+ users with React, Node.js, and MongoDB",
      "Designed RESTful APIs handling 50K+ daily requests with Express and PostgreSQL",
      "Led migration from monolith to microservices architecture, reducing deployment time by 60%",
      "Implemented CI/CD pipelines with GitHub Actions and Docker for automated testing and deployment",
    ],
  },
  {
    id: "freelance",
    company: "Freelance",
    role: "Web Developer",
    period: "2022 - 2023",
    color: "#ffc531",
    bullets: [
      "Delivered 12+ client projects including e-commerce platforms, dashboards, and landing pages",
      "Built and deployed Queen Jewellery, a live e-commerce store with an admin dashboard and online payments",
      "Built custom CMS solutions with Next.js and headless WordPress for content-heavy sites",
      "Integrated payment gateways (Stripe, Razorpay) and third-party APIs for 5+ clients",
    ],
  },
  {
    id: "vibrant",
    company: "Vibrant Ideas",
    role: "Frontend Developer Intern",
    period: "2021 - 2022",
    color: "#6b5be6",
    bullets: [
      "Developed responsive UI components with React and Tailwind CSS for the company product suite",
      "Collaborated with designers to implement pixel-perfect interfaces from Figma mockups",
      "Wrote unit tests achieving 85% code coverage using Jest and React Testing Library",
    ],
  },
];
