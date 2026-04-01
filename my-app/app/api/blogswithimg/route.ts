import { NextResponse } from "next/server";
import cloudinary from '@/app/lib/cloudinary';
import fs from "fs";
import path from "path";

const dataFilePath = path.join(process.cwd(), "app/problogs/lib/prodata.json");
export const runtime = "nodejs";

// read JSON
const getPosts = () => {
  const data = fs.readFileSync(dataFilePath, "utf-8");
  return JSON.parse(data);
};

// write JSON
const savePosts = (posts: any[]) => {
  fs.writeFileSync(dataFilePath, JSON.stringify(posts, null, 2));
};



export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const slug = searchParams.get("slug");

  const posts = getPosts();

  // ✅ if slug provided → return single post
  if (slug) {
    const post = posts.find((p: any) => p.slug === slug);

    if (!post) {
      return NextResponse.json(
        { message: "Post not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(post);
  }

  // ✅ else return all posts
  return NextResponse.json(posts);
}


export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const id = Number(formData.get("id"));
    const slug = formData.get("slug") as string;
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const content = formData.get("content") as string;
    const category = formData.get("category") as string;

    const file = formData.get("image") as File | null;

    // ✅ validation
    if (!id || !slug || !title || !description || !content || !category) {
      return NextResponse.json({ message: "All fields required" }, { status: 400 });
    }

    if (!file) {
      return NextResponse.json(
        { message: "Image is required" },
        { status: 400 }
      );
    }

    if (file.size > 2 * 1024 * 1024) {
  return Response.json({ message: "Max 2MB allowed" }, { status: 400 });
}

    // convert file → buffer → base64
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const base64 = buffer.toString("base64");
    const dataURI = `data:${file.type};base64,${base64}`;

    // ✅ upload to Cloudinary
    const uploadRes = await cloudinary.uploader.upload(dataURI, {
      folder: "aky_portfolio_uploads",
    });

    const imageUrl = uploadRes.secure_url;


    const posts = getPosts();

    const newPost = {
      id,
      slug,
      title,
      description,
      content,
      category,
      image: imageUrl,
    };

    posts.push(newPost);
    savePosts(posts);

    return NextResponse.json(
      { message: "Post saved with image", data: newPost },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json({ message: "Error uploading file" }, { status: 500 });
  }
}