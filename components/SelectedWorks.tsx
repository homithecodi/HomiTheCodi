import { projects, selectedWorks } from "@/app/[locale]/data/projects";
import SelectedWork from "@/components/SelectedWork";

export default function SelectedWorks() {
  const featuredProjects = selectedWorks
    .map((id) => projects.find((project) => project.id === id))
    .filter((project) => project !== undefined);

  return (
    <div className="flex md:flex-row flex-col gap-6 mt-12">
      {featuredProjects.map((project) => (
        <SelectedWork
          key={project.id}
          title={project.title}
          description={project.description}
          category={project.category}
          status={project.status}
          technologies={project.technologies}
          year={project.year}
          href={project.href}
          imageSrc={project.imageSrc}
          imageAlt={project.imageAlt || project.title}
          icon={project.icon}
        />
      ))}
    </div>
  );
}
