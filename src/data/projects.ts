type Project = {
    title: string;
    description: string;
    tags: string[];
}

export const projects: Project[] = [
    {
        title: "Booking Service",
        description: `In Software Architecture in Practice class, we were tasked with creating a booking service using
        microservices architecture. Making decisions on how to structure the service and what technologies to use was
        a key part of the project. We implemented Redis, PostgreSQL and .NET 10 with Clean Architecture/DDD principles.
        The service allows users to book appointments and manage their bookings efficiently.`,
        tags: ["System Design", ".NET 10", "Backend development"]
    },
    {
        title: "ashtrace",
        description: `For the Hackathon Nasa Space Apps Challenge 2026 at my town, I participated in a team that
        developed a web application called ashtrace. The app is designed to help harmonize data from NASA FIRMS'
        two main satellite sensors (MODIS/VIIRS). We used Uber's H3 geospatial indexing system
        to provide a more efficient way to visualize and analyze the data.`,
        tags: ["JavaScript", "Frontend development", "UI/UX"]
    },
    {
        title: "Workflow for a local restaurant",
        description: `A system to manage orders and reservations in WhatsApp for a restaurant. Implements n8n flows
        and a backend made in Express with Prisma and PostgreSQL.`,
        tags: ["Backend development", "Express", "n8n"]
    },
    {
        title: "EVA-IA",
        description: `An assistant system that pre-evaluates students' videos for the Centro Institucional de Lenguas
        (CIL) at the Universidad Autónoma de Yucatán. The system uses Whisper, MediaPipe and an LLM to review the videos
        based on a rubric given by the instructor.`,
        tags: ["Python", "AI", "Machine Learning"]
    }
]