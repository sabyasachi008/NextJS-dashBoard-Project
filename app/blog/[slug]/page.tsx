export default async function Page(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params
  return <h1>Blog post: {slug}</h1>
}