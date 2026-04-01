
import { Metadata } from "next";
import { getBlogBySlug } from "../../lib/prodata";
import { notFound } from "next/navigation";

type Props = {
  params: {
    slug: string;
  };
};

export async function generateMetadata({params}:Props): Promise<Metadata> {
  const {slug} = await params;
  const post  = await getBlogBySlug(slug);

  if(!post){
       return{
        title:"Post Not Found"
       }
    }

  return{
        title:post.title,
        description:post.description,
        openGraph:{
            title:post.title,
            description:post.description,
            url:`http://localhost:3000/problogs/blog/${slug}`
        }
    }

}

export default async function BlogDetail({ params }: Props) {

  const { slug } = await params; // ✅ unwrap
  const blog = getBlogBySlug(slug);

  if (!blog) return notFound();

  return (
    <div>
      <h1>{blog.title}</h1>
      <p><b>Category:</b> {blog.category}</p>
      <p>{blog.content}</p>
    </div>
  );
}