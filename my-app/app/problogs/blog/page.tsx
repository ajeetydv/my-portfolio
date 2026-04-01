import Link from "next/link";
import BlogCard from "../components/BlogCard";
import { getCategories, getFilteredBlogs } from "../lib/prodata";

type Props = {
  searchParams: Promise<{
    category?: string;
    sort?: "asc" | "desc";
    page?: string;
  }>;
};

export default async function BlogPage({ searchParams }: Props) {
  const params = await searchParams; // ✅ unwrap promise

  const category = params.category || "All";
  const sort = params.sort || "desc";
  const page = Number(params.page || "1");

  const limit = 2;

  const { blogs, total } = getFilteredBlogs({
    category,
    sort,
    page,
    limit
  });

  const categories = getCategories();
  const totalPages = Math.ceil(total / limit);

  return (
    <div>
      <h1>Professional Blog</h1>

      {/* Categories */}
      <div style={{ marginBottom: 20 }}>
        {categories.map(cat => (
          <Link
            key={cat}
            href={`./blog?category=${cat}`}
            style={{
              marginRight: 10,
              fontWeight: cat === category ? "bold" : "normal"
            }}
          >
            {cat}
          </Link>
        ))}
      </div>

      {/* Sorting */}
      <div>
        <Link href={`./blog?category=${category}&sort=asc&page=1`}>
          Sort Asc
        </Link>
        {" | "}
        <Link href={`./blog?category=${category}&sort=desc&page=1`}>
          Sort Desc
        </Link>
      </div>

      {/* Blogs */}
      {blogs.map(blog => (
        <BlogCard key={blog.id} blog={blog} />
      ))}

      {/* Pagination */}
      <div style={{ marginTop: 20 }}>

        {/* Prev Button */}
  <span style={{ marginRight: 10, opacity: page === 1 ? 0.5 : 1 }}>
  {page === 1 ? "← Prev" : (
    <Link href={`./blog?category=${category}&sort=${sort}&page=${page - 1}`}>
      ← Prev
    </Link>
  )}
</span>

        {Array.from({ length: totalPages }).map((_, i) => (

          <Link
            key={i}
            href={`./blog?category=${category}&sort=${sort}&page=${i + 1}`}
            style={{
              marginRight: 10,
              fontWeight: page === i + 1 ? "bold" : "normal"
            }}
          >
            {i + 1}
          </Link>
        ))}



   {/* Next Button */}
<span style={{ marginLeft: 10, opacity: page === totalPages ? 0.5 : 1 }}>
  {page === totalPages ? (
    "Next →"
  ) : (
    <Link
      href={`./blog?category=${category}&sort=${sort}&page=${page + 1}`}
    >
      Next →
    </Link>
  )}
</span>
      </div>
    </div>
  );
}