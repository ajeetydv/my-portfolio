import { NextResponse } from "next/server";

// helper validation
const isValidSlug = (slug: string) => {
  return /^[a-z0-9-]+$/.test(slug);
};

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { id, slug, title, description, content, category } = body;

    // ✅ Required fields validation
    if (!id || !slug || !title || !description || !content || !category) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    // ✅ Type validation
    if (typeof id !== "number") {
      return NextResponse.json(
        { message: "ID must be a number" },
        { status: 400 }
      );
    }

    // ✅ Slug validation
    if (!isValidSlug(slug)) {
      return NextResponse.json(
        { message: "Slug must be lowercase with hyphens only" },
        { status: 400 }
      );
    }

    // ✅ Length validation
    if (title.length < 5) {
      return NextResponse.json(
        { message: "Title must be at least 5 characters" },
        { status: 400 }
      );
    }

    if (description.length < 10) {
      return NextResponse.json(
        { message: "Description too short" },
        { status: 400 }
      );
    }

    // fake DB save
    const newPost = {
      id,
      slug,
      title,
      description,
      content,
      category,
    };

    return NextResponse.json(
      { message: "Post created successfully", data: newPost },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Invalid JSON or server error" },
      { status: 500 }
    );
  }
}