import Link from "next/link";
import { Blog } from "../lib/prodata";

export default function BlogCard({ blog }: { blog: Blog }) {
  return (
    <div key={blog.title} style={{ border: "1px solid #ccc", padding: 16, marginBottom: 16 }}>
      <h2>{blog.title}</h2>
      <p>{blog.description}</p>
      <small>{blog.category} | {blog.createdAt}</small>
      <br />
      <Link href={`./blog/${blog.slug}`}>Read More →</Link>
    </div>
  );
}