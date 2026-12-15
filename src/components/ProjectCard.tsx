import type { Project } from "../types";

type ProjectCardProps = { project: Project }

export default function ProjectCard({ project }: ProjectCardProps) {
    return (
        <article className="pixel-box p-4 flex flex-col gap-2">
            <h2 className="font-pixel text-lg">{project.title}</h2>
            <p>{project.description}</p>
            <ul aria-label="Project tags" className="flex gap-2 flex-wrap">
                {project.tags.map((tag) => (
                    <li key={tag} className="font-silkscreen bg-ivory border-2 border-shadow-gray text-shadow-gray px-2 py-1 text-xs">{tag}</li>
                ))}
            </ul>
        </article>
    )
}