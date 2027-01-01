import { Brain, Code2, Gamepad2, Music } from "lucide-react";
import type { Project } from "@/components/projects/ProjectTypes";

export const selectedWorks = ["next2048", "music-player"];
export const featuredProject = "next2048";

export const projects: Project[] = [
  {
    id: "music-player",
    title: "project1.title",
    description: "project1.description",
    year: "project1.year",
    category: "software",
    status: "in-development",
    href: "/projects/music-player",
    technologies: ["Next.js", "React", "Tailwind CSS"],
    size: "2x2",
    imageSrc: "/images/projects/project_music_cherry.png",
  },
  {
    id: "next2048",
    title: "project2.title",
    description: "project2.description",
    year: "project2.year",
    category: "game",
    status: "completed",
    href: "/projects/2048",
    technologies: ["Next.js", "React", "TypeScript"],
    size: "1x2",
    imageSrc: "/images/projects/project_2048.png",
    imageAlt: "Next 2048 game screenshot",
  },
  {
    id: "test1",
    title: "project3.title",
    description: "project3.description",
    year: "project3.year",
    category: "game",
    status: "experimental",
    href: "/projects/music-player",
    technologies: ["blender", "godot", "red alert"],
    size: "1x1",
    icon: <Brain size={48} />,
  },
];
