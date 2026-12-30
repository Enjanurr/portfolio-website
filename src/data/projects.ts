export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  imageAlt: string;
  imageFit?: "cover" | "contain";
  availabilityLabel: "Live demo" | "Live demo on request" | "Runs locally";
  // TODO: [PLACEHOLDER] Add your role and whether a project was solo or team if you want it displayed.
  role?: string;
  githubUrl?: string;
  // TODO: Add a live URL here later when deployed; do not render while empty.
  liveUrl?: string;
  liveNote?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "labtrace",
    title: "LabTrace",
    // INFERRED: Problem statement derived from provided LabTrace facts (access logs, equipment status, incident reports vs. manual logs/spreadsheets).
    description:
      "Tracks laboratory access logs, equipment status, and incident reports in one web app so lab records are not stuck in manual logs or spreadsheets.",
    tags: ["Django", "Python", "PostgreSQL", "Supabase", "Render"],
    image: "/labtrace.png",
    imageAlt:
      "LabTrace equipment inventory interface showing laboratory hardware assets, room assignments, and availability status",
    availabilityLabel: "Live demo",
    // TODO: [PLACEHOLDER] Add your role and whether LabTrace was a solo or team project — do not claim solo or team until filled in.
    role: undefined,
    // TODO: [PLACEHOLDER] Add GitHub repo URL if public/shareable.
    githubUrl: undefined,
    liveUrl: "https://labtrace.onrender.com/",
    liveNote: "Free hosting: the first load may take a moment.",
  },
  {
    id: "zenread",
    title: "ZenRead",
    // INFERRED: Problem statement derived from existing "MERN-stack Library Management System" description.
    description:
      "Helps libraries manage books, member records, and borrowing transactions in one centralized web app.",
    tags: ["MongoDB", "Express.js", "React", "Node.js"],
    image: "/zenread.png",
    imageAlt: "ZenRead library management system interface",
    availabilityLabel: "Runs locally",
    githubUrl: "https://github.com/Enjanurr/Webdev201.git",
  },
  {
    id: "kwezz",
    title: "Kwezz",
    // INFERRED: Problem statement derived from existing YouTube audio-to-quiz description.
    description:
      "Turns YouTube videos into practice quizzes by transcribing the audio and generating questions with AI.",
    tags: ["Next.js", "Django", "Cohere AI", "React"],
    image: "/kwezz.png",
    imageAlt: "Kwezz AI quiz generator interface",
    availabilityLabel: "Live demo on request",
    githubUrl: "https://github.com/Enjanurr/AI-Quiz-App.git",
  },
  {
    id: "parses",
    title: "Parses",
    // INFERRED: Problem statement derived from existing AI resume parser description.
    description:
      "Extracts structured details from uploaded resumes automatically to reduce manual review work.",
    tags: ["Next.js", "Django", "Cohere AI", "React"],
    image: "/parser.png",
    imageAlt: "Parses AI resume parser interface",
    availabilityLabel: "Live demo on request",
    githubUrl: "https://github.com/Enjanurr/Resume-AI-Parser.git",
  },
  {
    id: "movieapp",
    title: "MovieApp",
    // INFERRED: Problem statement derived from existing React Native movie browser description.
    description:
      "Provides a mobile interface for browsing movie details, built as a hands-on React Native practice project.",
    tags: ["React Native", "JavaScript"],
    image: "/movieapp.jpg",
    imageAlt: "MovieApp React Native mobile movie browser screenshot",
    imageFit: "contain",
    availabilityLabel: "Runs locally",
    githubUrl: "https://github.com/Enjanurr/MovieApp.git",
  },
  {
    id: "medify",
    title: "Medify",
    // INFERRED: Problem statement derived from existing telemedicine app description.
    description:
      "Connects patients and doctors for appointment scheduling and real-time chat, with AI-assisted symptom assessment.",
    tags: ["Next.js", "Express.js", "TypeScript", "MongoDB", "LangChain"],
    image: "/medify.png",
    imageAlt: "Medify telemedicine mobile interface screenshot",
    imageFit: "contain",
    availabilityLabel: "Live demo on request",
    githubUrl: "https://github.com/Enjanurr/Medify.git",
  },
  {
    id: "gdg-cit-u",
    title: "GDGoC CIT-U Website",
    // INFERRED: Problem statement derived from existing GDGoC CIT-U community website description.
    description:
      "Gives CIT-U students one place to explore GDGoC events, activities, and tech community opportunities.",
    tags: ["Next.js", "React", "Tailwind CSS", "GSAP"],
    image: "/gdg.png",
    imageAlt: "GDGoC CIT-U community website screenshot",
    availabilityLabel: "Runs locally",
    // TODO: Add GitHub repo URL if public/shareable.
    githubUrl: undefined,
  },
];
