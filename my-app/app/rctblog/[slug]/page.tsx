import BlogContent from "../recomps/BlogContent";

type Post = {
  id: number;
  slug: string;
  title: string;
  description: string;
  content: string;
  category: string;
  image: string;
};

async function getPost(slug: string): Promise<Post> {
  const res = await fetch(
    `http://localhost:3000/api/blogswithimg?slug=${slug}`,
    { cache: "no-store" }
  );

  return res.json();
}

export default async function BlogPage({ params }: any) {
  const { slug } = await params;

  const post = await getPost(slug);

  if (!post) return <div>No post found</div>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{post.title}</h1>

      <img src={post.image} alt={post.title} width={400} />

      {/* ✅ SAFE RENDER */}
      <BlogContent html={post.description} />
    </div>
  );
}