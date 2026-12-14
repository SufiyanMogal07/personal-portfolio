export interface experienceDataType {
  name: string;
  logo: string;
  website: string;
  linkedin: string;
  date: string;
  role: string;
  location: string;
  description: string;
}
export interface projectDataType {
  thumbnail: string;
  name: string;
  live: string;
  github: string;
  tags: string[];
  description: string;
}

export const experienceData: experienceDataType[] = [
  {
    name: "Awwaltech",
    logo: "/images/logos/awwaltech_logo.jpg",
    website: "https://www.awwaltech.com/",
    linkedin: "https://www.linkedin.com/company/awwaltech/",
    role: "Frontend Developer Intern",
    date: "July 2025 - October 2025 (4 months)",
    location: "Noida (Remote)",
    description:
      "Resolved 100+ production issues across frontend logic, UI/UX, API integration, routing edge cases, and responsive design using Next.js, TypeScript, and Tailwind CSS. Built URL-synced search, filtering, and sorting that preserves state across navigation, implemented location search with Google Maps Places API, and developed API-driven forms.",
  },
];

export const projectData: projectDataType[] = [
  {
    thumbnail: "/images/projects/joblogs_dashboard.png",
    name: "JobLog - Job Application Tracker",
    live: "https://joblogs.sufiyanmogal.me/",
    github: "https://github.com/SufiyanMogal07/joblogs-frontend",
    tags: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "JWT",
      "Zustand",
    ],
    description:
      "Track job applications and interviews with search, filtering, and dashboard analytics. Includes JWT authentication and protected routes, with Zustand for client-side state. Built with Next.js, TypeScript, Node.js, Express.js, PostgreSQL, and Prisma; deployed on Vercel, Render, and Supabase.",
  },
  {
    thumbnail: "/images/projects/crm_dashboard.png",
    name: "Tours & Travel CRM",
    live: "https://tour-verse-crm.infinityfreeapp.com/",
    github: "https://github.com/SufiyanMogal07/travel-crm",
    tags: [
      "PHP",
      "MySQL",
      "JavaScript",
      "REST API",
      "Bootstrap",
      "RBAC",
    ],
    description:
      "Built a full-stack CRM to manage customer workflows across multiple organizations, with role-based access and authentication. It uses PHP, MySQL, JavaScript, Bootstrap, and REST APIs.",
  },
  // {
  //   thumbnail: "/images/projects/gsap_creative_website.png",
  //   name: "Creative GSAP Website",
  //   live: "https://gsap-creative-website.vercel.app/",
  //   github: "https://github.com/SufiyanMogal07/gsap-creative-website",
  //   tags: ["HTML", "CSS", "JavaScript", "GSAP"],
  //   description:
  //     "A creative web experience exploring advanced animations, scroll interactions, and modern motion design using GSAP. Built to experiment with engaging user interfaces commonly found in marketing and creative agency websites.",
  // },
];
