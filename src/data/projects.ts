type Project = {
    title: string;
    description: string;
    tags: string[];
}

export const projects: Project[] = [
    {
        title: "Project 1",
        description: "This is the first project.",
        tags: ["TypeScript", "JavaScript", "Web Development"]
    },
    {
        title: "Project 2",
        description: "This is the second project.",
        tags: ["React", "Frontend", "UI/UX"]
    }
]