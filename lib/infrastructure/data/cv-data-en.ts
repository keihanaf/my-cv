import type { CVData } from "@/lib/domain/models/Profile";
import { employment } from "./employment";
import { mainProjects } from "./projects";
import { skills } from "./skills";

export const cvDataEn: CVData = {
  profile: {
    name: "Keihan Jafari",
    title: "Frontend Engineer",
    image: "/profile.jpg",
    about: `I specialize in frontend engineering with React, Next.js and TypeScript. At EatEasily, I combine product management and DevOps with hands-on development of sales tools and their Node.js and NestJS APIs. I previously led the frontend team at Treata.

“Who should I call first, and why?” I started with that question when designing Leads Hub at EatEasily. I brought each prospect’s buying stage, the reasons behind their score and the next follow-up into one view. Before picking up the phone, a sales rep can tell whether someone viewed a product or made it as far as checkout.

I work with sales, marketing and support to decide which problems to solve first. In the quiz builder, for example, I gave marketers control over how questions branch and how answers are scored. They can publish a quiz and review the responses themselves.

At Treata, I led the frontend team while still writing code. For iLive, I used WebSocket to keep viewer interactions in sync with live video. For Intelio, I built a dashboard where each organization could arrange live charts for its devices and set alerts. I also mentored developers across our web and mobile projects.

I use TanStack Query to manage server data and React Hook Form with Zod to build and validate forms. My DevOps work includes automating builds with GitHub Actions and deploying services with Docker Compose and Coolify.

In my personal project, Semiya, I’m exploring how an AI assistant can explain sales forecasts. A dedicated analytics service calculates the figures. The assistant uses them to explain what changed and suggest which customers to follow up with. I’m also pursuing a master’s degree in Computer Systems Architecture at Islamic Azad University, Science and Research Branch.`,
  },
  skills,
  experiences: [
    {
      ...employment.eateasily,
      company: "EatEasily",
      position: "Full-Stack Developer · Product Manager · DevOps Engineer",
      description:
        "I set product priorities with sales, marketing and support teams. I developed a quiz builder, lead nurturing workflows and a CRM so staff can follow customers from their first response through enrollment and support. I also develop and deploy the Node.js and NestJS services behind these tools.",
    },
    {
      ...employment.treata,
      company: "Treata",
      position: "Frontend Tech Lead & Frontend Engineer",
      description:
        "I led the frontend team across web and mobile, mentored developers and built the live video interface for iLive and the device management dashboard for Intelio. Our Agile team worked in Scrum sprints. I used Rancher to manage application deployments on Kubernetes.",
    },
    {
      ...employment.banico,
      company: "Banico – Bani Ertebatat Mahan",
      position: "Frontend Developer",
      description:
        "I built interactive features that brought game mechanics into Banico’s products.",
    },
    {
      ...employment.galaxy,
      company: "Galaxy Community",
      position: "Frontend Developer · FiveM Roleplay Server",
      description:
        "I turned Figma designs into a phone interface, an admin dashboard and a heads-up display for a GTA roleplay server. I worked with the server team to connect the React components to live game events through FiveM NUI.",
    },
  ],
  projects: [
    ...mainProjects("en"),
    {
      id: "2",
      title: "Feature Toggle Architecture",
      description:
        "Scalable feature flag system implementing clean architecture patterns for gradual feature rollouts and A/B testing.",
      url: "https://github.com/keihanaf/feature-toggle-architecture",
      type: "mini",
    },
    {
      id: "3",
      title: "Dynamic Form Builder",
      description:
        "Flexible form generation system with JSON schema validation, conditional fields, and custom validators.",
      url: "https://github.com/keihanaf/dynamic-form-builder",
      type: "mini",
    },
    {
      id: "4",
      title: "Reactive Theme System",
      description:
        "Advanced theming solution with CSS variables, real-time updates, and persistent user preferences.",
      url: "https://github.com/keihanaf/reactive-theme-system",
      type: "mini",
    },
    {
      id: "5",
      title: "Notification Center",
      description:
        "Real-time notification management system with WebSocket integration and priority queuing.",
      url: "https://github.com/keihanaf/notification-center",
      type: "mini",
    },
    {
      id: "12",
      title: "Voice AI",
      description:
        "Audio signal reconstruction using metaheuristic evolutionary algorithms. Upload or record a .wav file and watch GA, PSO, or DE converge toward the original waveform in real time.",
      url: "https://github.com/keihanaf/voice-ai",
      type: "mini",
      technologies: [
        "Next.js",
        "React 19",
        "Tailwind CSS",
        "PostgreSQL",
        "Web Audio API",
        "Recharts",
      ],
    },
  ],
  socials: [
    {
      id: "1",
      platform: "GitHub",
      username: "keihanaf",
      url: "https://github.com/keihanaf",
      icon: "github",
    },
    {
      id: "2",
      platform: "Telegram",
      username: "keihanaf",
      url: "https://t.me/keihanaf",
      icon: "telegram",
    },
    {
      id: "3",
      platform: "Instagram",
      username: "keihanjafari",
      url: "https://instagram.com/keihanjafari",
      icon: "instagram",
    },
    {
      id: "4",
      platform: "LinkedIn",
      username: "keihan-jafari",
      url: "https://www.linkedin.com/in/keihan-jafari-8109ba336",
      icon: "linkedin",
    },
  ],
  education: [
    {
      id: "masters",
      degree: "Master’s Degree",
      institution: "Islamic Azad University, Science and Research Branch",
      major: "Computer Systems Architecture",
      status: "In progress",
    },
    {
      id: "1",
      degree: "Bachelor’s Degree",
      institution: "Islamic Azad University, Karaj Branch",
      major: "Computer Software Engineering",
      status: "Graduated March 2026 · 4 years",
    },
  ],
  contact: {
    telegram: "keihanaf",
    phone: "09381385984",
  },
};
