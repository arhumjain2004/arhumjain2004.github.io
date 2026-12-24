export interface ProjectImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}
export interface Project {
  title: string;
  subtitle?: string;
  category: string;
  repo: string;
  image?: ProjectImage;
  previewLabel?: string;
  description: string;
  status?: string;
  details: string[];
  stack: string[];
}
export interface ExperienceEntry {
  company: string;
  role: string;
  dates: string;
  summary: string;
  emphasis?: string;
  text: string;
  training?: boolean;
  tags: string[];
}
export type SkillGroups = Record<string, string[]>;
export type Achievement = [name: string, issuer: string, url?: string];
export const profile = {
  name: "Arhum Jain",
  location: "Delhi, India",
  email: "arhumj614@gmail.com",
  url: "https://arhumjain2004.github.io/",
  role: "Full-Stack Developer",
  focus: "Software Engineering & Generative AI",
  intro:
    "I'm a passionate software developer focused on building scalable web applications, intuitive user experiences, and intelligent AI-powered solutions. I enjoy turning complex problems into practical, reliable software.",
  college: "Bharati Vidyapeeth’s College of Engineering, New Delhi",
  degree: "Bachelor of Technology in Electronics and Communication Engineering",
  start: 2023,
  year: 2027,
  cgpa: "8.74",
  solved: "200+",
  links: {
    GitHub: "https://github.com/arhumjain2004",
    LinkedIn: "https://www.linkedin.com/in/arhum-jain-5192a32a0/",
    LeetCode: "https://leetcode.com/u/arhum_2004/",
  },
  about: [
    "I'm a final-year Electronics and Communication Engineering student based in New Delhi, with a passion for software development and emerging technologies. I enjoy building end-to-end applications, designing efficient backend systems, and integrating AI into practical solutions.",
    "My interests include full-stack development, backend engineering, Generative AI, and algorithmic problem-solving.",
  ],
};
export const experience: ExperienceEntry[] = [
  {
    company: "MIRAIX Private Limited",
    role: "Web Developer Intern",
    dates: "July 2026 – August 2026",
    summary: "WorkSphere · MERN project and task management platform",
    tags: [
      "React.js",
      "Tailwind CSS",
      "REST APIs",
      "JWT",
      "Express.js",
      "MongoDB",
    ],
    emphasis: "Integrated 17 RESTful API endpoints",
    text: " for authentication, projects, tasks, and teams. Built responsive React and Tailwind CSS interfaces with JWT sign-in and role-based access. Worked with backend developers on Express.js and MongoDB integration and cross-browser fixes.",
  },
  {
    company: "IBM SkillsBuild × AICTE",
    role: "Generative AI & Cloud Computing Intern",
    dates: "May 2026 – June 2026",
    summary: "BharatCares (CSRBOX) · Six-week virtual training internship",
    training: true,
    tags: [
      "Generative AI",
      "Large Language Models",
      "Prompt Engineering",
      "Cloud APIs",
    ],
    text: "Studied large language models, prompt engineering, cloud API architecture, and cloud-based AI workflows.",
  },
];
export const projects: Project[] = [
  {
    title: "DocMind AI",
    subtitle: "Intelligent RAG Document Assistant",
    category: "Full-Stack Generative AI Application",
    repo: "DocMind-AI",
    image: {
      src: "/images/projects/image1.png",
      width: 1919,
      height: 905,
      alt: "DocMind AI dashboard with PDF upload, AI chat, and document activity counts.",
    },
    description:
      "Ask questions about a PDF and check each answer against source excerpts, page references, and similarity scores.",
    details: [
      "Generated summaries, quizzes, and flashcards from uploaded PDFs.",
      "Extracted text by page and split it into chunks of up to 1,000 characters with a 200-character overlap.",
      "Generated 384-dimensional embeddings with Transformers.js and retrieved relevant passages through semantic search in Qdrant.",
      "Used Ollama to run Llama 3.2 in the RAG pipeline and validated structured AI responses.",
      "Implemented JWT authentication and document ownership checks.",
    ],
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Qdrant",
      "Transformers.js",
      "Ollama",
      "Tailwind CSS",
    ],
  },
  {
    title: "BeatFlow",
    subtitle: "Full-Stack Music Streaming Application",
    category: "MERN Stack Application",
    repo: "Beatflow-fullstack",
    image: {
      src: "/images/projects/image2.png",
      width: 1856,
      height: 900,
      alt: "BeatFlow sign-in page with a green audio waveform and email and password fields.",
    },
    description:
      "Listeners can search and queue music while artists upload and manage tracks.",
    details: [
      "Built playback controls for seeking, volume, and mute across devices.",
      "Implemented JWT authentication and role-based access for artists and listeners.",
      "Integrated REST APIs and ImageKit cloud storage for song uploads and management.",
      "Built a responsive, paginated music library with debounced search.",
    ],
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "ImageKit",
    ],
  },
  {
    title: "Generalized Fake News Detection using BERT",
    category: "Academic Research Project",
    repo: "EC-FGM-FRAT-Fake-News-Detection",
    previewLabel: "Research Architecture",
    image: {
      src: "/images/projects/bert-architecture.svg",
      width: 1856,
      height: 900,
      alt: "Research architecture: BERT article features and reranked evidence feed classification alongside source metadata and retrieval confidence. FGM is used during training.",
    },
    description:
      "Studied how retrieved evidence and source metadata inform BERT classification.",
    status: "Co-authored manuscript pending submission.",
    details: [
      "Explored evidence retrieval, source credibility assessment, and adversarial training techniques.",
      "Investigated cross-dataset generalization and evaluated classification using accuracy, precision, recall, and F1-score.",
    ],
    stack: [
      "Python",
      "BERT",
      "PyTorch",
      "Hugging Face Transformers",
      "NLP",
      "Machine Learning",
    ],
  },
];
export const skills: SkillGroups = {
  "Programming Languages": ["C++", "JavaScript", "Python", "SQL"],
  "Frontend Development": [
    "React.js",
    "Next.js",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
  ],
  "Backend Development": [
    "Node.js",
    "Express.js",
    "RESTful APIs",
    "JWT Authentication",
    "Role-Based Access Control",
  ],
  Databases: ["MongoDB", "MySQL", "Qdrant"],
  "AI and Machine Learning": [
    "Generative AI",
    "Large Language Models",
    "Retrieval-Augmented Generation",
    "NLP",
    "BERT",
    "PyTorch",
    "Hugging Face Transformers",
    "Vector Embeddings",
    "Semantic Search",
    "Prompt Engineering",
  ],
  "Developer Tools": ["Git", "GitHub", "Postman", "Vercel", "Render", "Ollama"],
  "Computer Science Fundamentals": [
    "Data Structures & Algorithms",
    "Object-Oriented Programming",
    "Database Management Systems",
    "Operating Systems",
    "Computer Networks",
  ],
};
export const achievements: Achievement[] = [
  [
    profile.solved + " DSA problems solved in C++",
    "LeetCode",
    profile.links.LeetCode,
  ],
  ["Complete Web Development Course", "Udemy · July 2026"],
  [
    "Generative AI & Cloud Computing Internship",
    "IBM SkillsBuild × AICTE · June 2026",
  ],
];
