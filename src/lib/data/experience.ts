export interface WorkExperience {
  jobTitle: string;
  companyName: string;
  companyUrl?: string;
  employmentType: string;
  location: string;
  startDate: string;
  endDate?: string;
  currentlyWorking: boolean;
  description: string;
  skillsUsed: string[];
  industry?: string;
  featured?: boolean;
}

export interface Education {
  degree: string;
  fieldOfStudy: string;
  schoolName: string;
  schoolUrl?: string;
  startDate: string;
  endDate?: string;
  gradeOrScore?: string;
  description?: string;
  skillsGained: string[];
  featured?: boolean;
}

export interface Certification {
  certificationName: string;
  issuingOrganization: string;
  issueDate: string;
  expirationDate?: string;
  credentialUrl?: string;
  description?: string;
}

export const experiences: WorkExperience[] = [
  {
    jobTitle: "Software Engineer · Spectrum (Charter)",
    companyName: "Red Ventures",
    companyUrl: "https://www.redventures.com",
    employmentType: "Full-time",
    location: "Fort Mill, SC",
    startDate: "Jun 2024",
    currentlyWorking: true,
    description:
      "Own Spectrum's agent software factory on Red Ventures' internal agent platform — ticket-to-reviewed-PR build agent, Slack team assistant, and specialist agents for SRE, experiments, accessibility, and PR review (authored 350 of the repo's 362 merged PRs). Led architecture and launch readiness for a greenfield Next.js internet-order/SEM platform, certified the revenue flow with k6 capacity testing at 18K visits/hour, stood up OIDC-secured GitHub Actions deploys to ECS/Fargate across three environments from scratch, and established launch observability (New Relic APM, Rootly, alerts, on-call, runbooks) — all with zero agent-authored reverts since rollout.",
    skillsUsed: [
      "TypeScript",
      "Next.js",
      "React",
      "Go",
      "AWS (ECS/Fargate)",
      "Terraform",
      "GitHub Actions",
      "k6",
      "New Relic",
      "Claude/Codex Agents",
    ],
    industry: "Media & Commerce",
    featured: true,
  },
  {
    jobTitle: "Full-Stack Engineer",
    companyName: "Brain Sprite",
    employmentType: "Full-time",
    location: "Remote",
    startDate: "Jun 2023",
    endDate: "Oct 2023",
    currentlyWorking: false,
    description:
      "Architected and shipped a full-stack Ed-tech app and Chrome extension using Supabase, Next.js, and OAuth. Built end-to-end auth via Supabase Auth, Edge Functions, and PostgreSQL RLS — enforcing fine-grained access control across the platform.",
    skillsUsed: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "OAuth"],
    industry: "EdTech",
  },
  {
    jobTitle: "Open Source Contributor",
    companyName: "Epicenter (Y Combinator)",
    employmentType: "Volunteer",
    location: "Remote",
    startDate: "2023",
    currentlyWorking: false,
    description:
      "Implemented devcontainer/Docker setup and authored contributing guidelines for an open-source local-first productivity ecosystem.",
    skillsUsed: ["SvelteKit", "Rust", "Docker", "DevContainers"],
  },
  {
    jobTitle: "Front-End Developer",
    companyName: "Creolio",
    employmentType: "Volunteer",
    location: "Remote",
    startDate: "2023",
    currentlyWorking: false,
    description:
      "Built user-facing features for a Spanglish language learning platform.",
    skillsUsed: ["Next.js", "Django", "TypeScript"],
  },
];

export const education: Education[] = [
  {
    degree: "Bachelor of Science",
    fieldOfStudy: "Computer Science",
    schoolName: "Western Governors University",
    schoolUrl: "https://www.wgu.edu",
    startDate: "Sep 2022",
    endDate: "Aug 2024",
    skillsGained: [
      "Algorithms",
      "Data Structures",
      "Software Engineering",
      "Discrete Math",
    ],
    featured: true,
  },
  {
    degree: "Associate of Science",
    fieldOfStudy: "Engineering",
    schoolName: "Northern Virginia Community College",
    schoolUrl: "https://www.nvcc.edu",
    startDate: "Aug 2020",
    endDate: "Jan 2022",
    gradeOrScore: "3.86",
    skillsGained: [
      "Calculus",
      "Physics",
      "Linear Algebra",
      "Engineering Fundamentals",
    ],
  },
  {
    degree: "Associate of Science",
    fieldOfStudy: "Science with Specialization in Math",
    schoolName: "Northern Virginia Community College",
    schoolUrl: "https://www.nvcc.edu",
    startDate: "Aug 2020",
    endDate: "Jan 2022",
    gradeOrScore: "3.80",
    skillsGained: ["Statistics", "Calculus", "Differential Equations"],
  },
];

export const certifications: Certification[] = [];
