import Image from 'next/image'
import Link from 'next/link'

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const filters = (await searchParams).filters

  return (
    <main style={{ 
      padding: '2rem', 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '100vh' 
    }}>
      <h1>Home Page</h1>

      {/* Blogs Button */}
      <Link href="/blog">
        <button
          style={{
            marginTop: '1rem',
            padding: '0.6rem 1.2rem',
            borderRadius: '6px',
            border: 'none',
            cursor: 'pointer',
            backgroundColor: '#2b66dc',
            color: '#fff',
          }}
        >
          Go to Blogs
        </button>
      </Link>

      {/* Debug filters */}
      <pre style={{ marginTop: '2rem' }}>
        {JSON.stringify(filters, null, 2)}
      </pre>
    </main>
  )
}
