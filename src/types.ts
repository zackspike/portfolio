export type View = 'home' | 'about' | 'projects' | 'contact'

export type Tech = {
    name: string,
    image: string
}

export type Project = {
    title: string,
    description: string,
    tags: string[]
}

export type Interest = {
    name: string
}
