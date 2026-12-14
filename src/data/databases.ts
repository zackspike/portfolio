type Database = {
    name: string;
    image: string;
}

export const databases: Database[] = [
    {
        name: "PostgreSQL",
        image: "/logos/postgres.avif"
    },
    {
        name: "MongoDB",
        image: "/logos/mongodb.avif"
    },
    {
        name: "MySQL",
        image: "/logos/mysql.avif"
    },
    {
        name: "Redis",
        image: "/logos/redis.avif"
    }
]