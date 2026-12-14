type Libs = {
    name: string;
    image: string;
}

type Frameworks = {
    name: string;
    image: string;
}

export const libs: Libs[] = [
    {
        name: "React",
        image: "/logos/react.avif"
    },
    {
        name: "TailwindCSS",
        image: "/logos/tailwindcss.avif"
    },
    {
        name: "Next.js",
        image: "/logos/nextjs.avif"
    }
]

export const frameworks: Frameworks[] = [
    {
        name: "Express.js",
        image: "/logos/expressjs.avif"
    },
    {
        name: "FastAPI",
        image: "/logos/fastapi.avif"
    }
]