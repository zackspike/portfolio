import { projects } from '../data/projects';

export default function Projects() {
    return (
        <section id="projects">
            {projects.map((project) => (
                <div key={project.title}>
                    <h2>{project.title}</h2>
                    <p>{project.description}</p>
                    <ul>
                        {project.tags.map((tag) => (
                            <li key={tag}>{tag}</li>
                        ))}
                    </ul>
                </div>
                ))}
        </section>
    )
}