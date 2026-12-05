import type { Project } from "../projects";

export const webProjects: Project[] = [
  {
    slug: "lodexi-ai-knowledge-platform",
    overline: "AI & RAG Platform • Sep 2026 – Present",
    title: "LODEXI",
    category: "Web",
    shortDescription:
      "Web-based platform for AI knowledge management and organizational documents, integrated directly with an underlying RAG processing engine.",
    techStack: ["Web Platform", "RAG Engine", "LLM APIs", "PostgreSQL (pgvector)"],
    github: "#",
    external: "#",
    longDescription:
      "LODEXI is an independent software project built to help teams organize internal knowledge and organizational documents for AI workflows. The platform bridges a structured web management interface with a Retrieval-Augmented Generation (RAG) processing engine so documents can be indexed, retrieved, and queried reliably.",
  },
  {
    slug: "jiu-staff-portal",
    overline: "Full-Stack Web System • Sep 2026 – Feb 2027",
    title: "JIU Staff Portal",
    category: "Web",
    shortDescription:
      "University Staff Portal built from scratch featuring organizational profiles, administrative and student records, role management, and superadmin access.",
    techStack: ["Full-Stack Web", "Role Management", "Superadmin RBAC", "Database"],
    github: "#",
    external: "#",
    longDescription:
      "Built from scratch based on requirements from a faculty supervisor at Jakarta International University. The portal centralizes organizational profiles, administrative workflows, and student information with granular user role management and dedicated superadmin access control.",
  },
  {
    slug: "campus-dormitory-services-platform",
    overline: "Product & Full-Stack • Aug 2026",
    title: "Campus & Dormitory Services Platform",
    category: "Web",
    shortDescription:
      "Student-service platform covering cafeteria meal check-ins, digital exit permissions, borrowing workflows, and a student marketplace.",
    techStack: ["Product Development", "Workflow Automation", "AI-Assisted Dev"],
    github: "#",
    external: "#",
    longDescription:
      "Led product development for an integrated campus and dormitory services system. Designed and implemented end-to-end student workflows spanning cafeteria meal check-ins, digital exit permissions, item borrowing services, and a campus student marketplace.",
  },
  {
    slug: "student-information-portal-web",
    overline: "Academic Portal & SSO • May – Jun 2026",
    title: "JIU Student Information Portal",
    category: "Web",
    shortDescription:
      "Centralized student portal providing access to academic schedules, department documents, scholarship info, campus services, and Google OAuth SSO.",
    techStack: ["Web Development", "Google OAuth SSO", "Academic Services"],
    github: "#",
    external: "#",
    longDescription:
      "Developed a centralized student information portal at Jakarta International University so students can access academic schedules, department documents, scholarship announcements, and campus services in one place, secured with Google OAuth-based Single Sign-On (SSO).",
  },
  {
    slug: "jiu-library-website",
    overline: "Digital Library System • Oct 2025 – Dec 2026",
    title: "JIU Library Website",
    category: "Web",
    image: "/assets/jiulibrary.png",
    shortDescription:
      "University digital library platform providing centralized access to book catalogs, academic resources, and library services for students and staff.",
    techStack: ["HTML", "CSS", "JavaScript", "Digital Attendance"],
    github: "https://github.com/LindungiLw/jiulibrary_web",
    external: "https://jiulibrary.ac/",
    longDescription:
      "Developed and implemented the JIU Library website to support digital library services and academic information access. Paired with a custom digital attendance system and operational workstation setup to streamline daily library services.",
  },
  {
    slug: "jiu-library-press",
    overline: "Academic Publishing Web",
    title: "JIU Library Press",
    category: "Web",
    shortDescription:
      "A web platform for publishing and managing academic works, articles, and institutional publications within the university environment.",
    techStack: ["HTML", "CSS", "JavaScript"],
    github: "#",
    external: "#",
    longDescription:
      "JIU Library Press is a web-based platform designed to support the publication and dissemination of academic content such as journals, articles, and institutional works. The system provides a structured interface for managing publications, allowing users to explore scholarly content easily.",
  },
  {
    slug: "vigenere-cipher",
    overline: "Cryptography Web Tool",
    title: "Vigenère Cipher",
    category: "Web",
    image: "/assets/vigenerecipher.png",
    shortDescription:
      "A web-based tool for encrypting and decrypting text using the Vigenère Cipher algorithm in a simple and interactive interface.",
    techStack: ["HTML", "CSS", "JavaScript"],
    github: "#",
    external: "#",
    longDescription:
      "This project is a web implementation of the Vigenère Cipher, a classic encryption technique in cryptography. Users can input plain text and a key to generate encrypted messages, as well as decrypt encoded text easily. The interface is designed to be intuitive for learning and demonstrating encryption concepts.",
  },
  {
    slug: "jiu-pingpong26",
    overline: "Campus Event Web",
    title: "JIU Pingpong 26",
    category: "Web",
    image: "/assets/pingpong26.png",
    shortDescription:
      "A web platform for managing and showcasing table tennis events, schedules, and participant information within the campus community.",
    techStack: ["HTML", "CSS", "JavaScript"],
    github: "#",
    external: "#",
    longDescription:
      "JIU Pingpong 26 is a web application designed to support the organization of table tennis activities and events. It provides information about match schedules, participants, and event details in a structured and accessible way.",
  },
  {
    slug: "naskala-baca",
    overline: "Digital Reading Platform",
    title: "Naskala Baca",
    category: "Web",
    image: "/assets/naskalabaca.png",
    shortDescription:
      "A digital reading platform that provides access to various written works, encouraging a modern and engaging reading experience.",
    techStack: ["HTML", "CSS", "JavaScript"],
    github: "#",
    external: "#",
    longDescription:
      "Naskala Baca is a web-based reading platform designed to make written content more accessible and engaging. Users can explore various types of texts in a clean interface focused on readability and digital literacy.",
  },
];
