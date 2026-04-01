import { NextResponse } from "next/server";
import cloudinary from "../../lib/cloudinary";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    console.log([...formData.entries()]); // debug

    const file = formData.get("image") as File;

    // ✅ validations
    if (!file) {
      return NextResponse.json({ message: "No file received" }, { status: 400 });
    }

    if (file.size === 0) {
      return NextResponse.json({ message: "Empty file" }, { status: 400 });
    }

    if (!file.type.startsWith("image/")) {
      return NextResponse.json({ message: "Only images allowed" }, { status: 400 });
    }

    // ✅ convert file → buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // ✅ buffer → base64
    const base64 = buffer.toString("base64");
    const dataURI = `data:${file.type};base64,${base64}`;

    // ✅ upload to Cloudinary
    const uploadRes = await cloudinary.uploader.upload(dataURI, {
      folder: "tiptap_uploads",
    });

    // ✅ return real URL
    return NextResponse.json({
      url: uploadRes.secure_url,
    });

  } catch (err: any) {
    console.error("UPLOAD ERROR:", err);

    return NextResponse.json(
      { message: err.message },
      { status: 500 }
    );
  }
}