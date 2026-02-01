import Link from 'next/link'
import { Post as PostType } from '@/app/lib/posts'

export default function Post({ post }: { post: PostType }) {
  return (
    <div style={{ marginBottom: '1rem', padding: '1rem', border: '1px solid #ccc' }}>
       <Link href={`/blog/${post.slug}`}>
         <h2 style={{ margin: '0 0 0.5rem 0' }}>{post.title}</h2>
       </Link>
       <p style={{ margin: 0 }}>{post.content}</p>
       <small>{new Date(post.createdAt).toLocaleDateString()}</small>
    </div>
  )
}