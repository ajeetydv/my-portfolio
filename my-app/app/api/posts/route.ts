import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const dataFilePath = path.join(process.cwd(), "app/problogs/lib/prodata.json");
const uploadDir = path.join(process.cwd(), "public/uploads");

// ensure upload folder exists
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// read JSON
const getPosts = () => {
  const data = fs.readFileSync(dataFilePath, "utf-8");
  return JSON.parse(data);
};

// write JSON
const savePosts = (posts: any[]) => {
  fs.writeFileSync(dataFilePath, JSON.stringify(posts, null, 2));
};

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

    let imagePath = "";

    // ✅ handle file upload
    if (file && file.size > 0) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const fileName = `${Date.now()}-${file.name}`;
      const filePath = path.join(uploadDir, fileName);

      fs.writeFileSync(filePath, buffer);

      imagePath = `/uploads/${fileName}`;
    }

    const posts = getPosts();

    const newPost = {
      id,
      slug,
      title,
      description,
      content,
      category,
      image: imagePath,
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