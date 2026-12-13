export interface Skill {
  skillName: string;
  proficiencyLevel: string;
  proficiencyPercentage: number;
  featured?: boolean;
}

export const skillsByCategory: Record<string, Skill[]> = {
  Languages: [
    {
      skillName: "TypeScript / JavaScript",
      proficiencyLevel: "Advanced",
      proficiencyPercentage: 92,
      featured: true,
    },
    {
      skillName: "Go",
      proficiencyLevel: "Advanced",
      proficiencyPercentage: 85,
      featured: true,
    },
    {
      skillName: "Python",
      proficiencyLevel: "Intermediate",
      proficiencyPercentage: 70,
    },
    {
      skillName: "Ruby",
      proficiencyLevel: "Intermediate",
      proficiencyPercentage: 65,
    },
    {
      skillName: "SQL",
      proficiencyLevel: "Advanced",
      proficiencyPercentage: 82,
    },
  ],
  Frontend: [
    {
      skillName: "React / Next.js",
      proficiencyLevel: "Advanced",
      proficiencyPercentage: 90,
      featured: true,
    },
    {
      skillName: "Svelte / SvelteKit",
      proficiencyLevel: "Advanced",
      proficiencyPercentage: 82,
      featured: true,
    },
    {
      skillName: "Redux",
      proficiencyLevel: "Proficient",
      proficiencyPercentage: 78,
    },
    {
      skillName: "Tailwind CSS",
      proficiencyLevel: "Advanced",
      proficiencyPercentage: 90,
    },
    {
      skillName: "HTMX",
      proficiencyLevel: "Intermediate",
      proficiencyPercentage: 65,
    },
  ],
  "Backend & APIs": [
    {
      skillName: "NestJS",
      proficiencyLevel: "Proficient",
      proficiencyPercentage: 80,
      featured: true,
    },
    {
      skillName: "Express.js",
      proficiencyLevel: "Advanced",
      proficiencyPercentage: 85,
    },
    {
      skillName: "Ruby on Rails",
      proficiencyLevel: "Intermediate",
      proficiencyPercentage: 60,
    },
    {
      skillName: "Django",
      proficiencyLevel: "Intermediate",
      proficiencyPercentage: 60,
    },
  ],
  "Databases & Storage": [
    {
      skillName: "PostgreSQL",
      proficiencyLevel: "Advanced",
      proficiencyPercentage: 85,
      featured: true,
    },
    {
      skillName: "MongoDB",
      proficiencyLevel: "Proficient",
      proficiencyPercentage: 72,
    },
    {
      skillName: "Redis",
      proficiencyLevel: "Intermediate",
      proficiencyPercentage: 65,
    },
    {
      skillName: "Supabase",
      proficiencyLevel: "Proficient",
      proficiencyPercentage: 78,
    },
  ],
  "AI & Agents": [
    {
      skillName: "Agent Workflows & Governance",
      proficiencyLevel: "Advanced",
      proficiencyPercentage: 90,
      featured: true,
    },
    {
      skillName: "Human-in-the-Loop Review Pipelines",
      proficiencyLevel: "Advanced",
      proficiencyPercentage: 88,
    },
    {
      skillName: "Agent Evals & Release Gates",
      proficiencyLevel: "Advanced",
      proficiencyPercentage: 85,
    },
    {
      skillName: "LLM Classification (Genkit)",
      proficiencyLevel: "Proficient",
      proficiencyPercentage: 75,
    },
    {
      skillName: "AI-Assisted Delivery (Claude, Codex)",
      proficiencyLevel: "Advanced",
      proficiencyPercentage: 92,
      featured: true,
    },
  ],
  "Infrastructure & Tools": [
    {
      skillName: "AWS (ECS/Fargate, CloudFront)",
      proficiencyLevel: "Advanced",
      proficiencyPercentage: 85,
      featured: true,
    },
    {
      skillName: "Terraform",
      proficiencyLevel: "Advanced",
      proficiencyPercentage: 82,
      featured: true,
    },
    {
      skillName: "OIDC-Secured GitHub Actions CI/CD",
      proficiencyLevel: "Advanced",
      proficiencyPercentage: 85,
    },
    {
      skillName: "Docker",
      proficiencyLevel: "Proficient",
      proficiencyPercentage: 75,
    },
    {
      skillName: "k6 Capacity Testing",
      proficiencyLevel: "Proficient",
      proficiencyPercentage: 72,
    },
    {
      skillName: "Akamai",
      proficiencyLevel: "Proficient",
      proficiencyPercentage: 65,
    },
    {
      skillName: "New Relic",
      proficiencyLevel: "Proficient",
      proficiencyPercentage: 70,
    },
    {
      skillName: "Rootly",
      proficiencyLevel: "Proficient",
      proficiencyPercentage: 65,
    },
    {
      skillName: "Git",
      proficiencyLevel: "Advanced",
      proficiencyPercentage: 88,
    },
  ],
};
