import type { ReactNode } from "react";

export type ProjectStatus =
  | "completed"
  | "in-development"
  | "experimental"
  | "archived";

export type ProjectSize = "1x1" | "1x2" | "2x1" | "2x2" | "3x2" | "3x3";

export type Project = {
  id: string;
  title: string;
  description: string;
  category: string;
  status: ProjectStatus;
  technologies: string[];
  year: string;
  href: string;
  size: ProjectSize;

  image?: ReactNode;
  imageSrc?: string;
  imageAlt?: string;
  icon?: ReactNode;
};
