import { getPosts } from '@/app/lib/posts'
import Post from '@/app/ui/post'

export default async function Page() {

    const posts = await getPosts();

    return (
        <main>
            <h1>Posts</h1>
            
            {posts.map((post)=> (
                <Post key = {post.id} post = {post}/>
        ))}
        </main>
    )

}