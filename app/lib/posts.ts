export type Post = {
    id: string,
    slug: string,
    title: string,
    content: string, 
    createdAt: string
}


export async function getPosts(): Promise<Post[]> {
    return [
        {
            id:'1',
            slug: 'hello-nextjs',
            title:'Hello Next.js',
            content:'This is a dummy post for development',
            createdAt: new Date().toISOString(),
        },
        {
            id:'2',
            slug: 'dummy-second-post',
            title:'Dummy Second Post',
            content: 'This is a dummy post for development',
            createdAt: new Date().toISOString(),
        },
    ]
}