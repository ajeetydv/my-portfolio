
"use client";

import { useState, useRef } from "react";
import TiptapEditor from "../componets/TiptapEditor";

export default function CreatePost() {
  const [form, setForm] = useState({
    id: "",
    slug: "",
    title: "",
    description: "", // ✅ now HTML from TipTap
    content: "",
    category: "",
  });

  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<any>({});
  const [message, setMessage] = useState("");

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleEditorChange = (value: string) => {
    setForm({ ...form, description: value });
  };

  const handleFileChange = (e: any) => {
    setFile(e.target.files[0]);
  };

  const validate = () => {
    const newErrors: any = {};

    if (!form.id) newErrors.id = "ID required";
    if (!form.slug) newErrors.slug = "Slug required";
    if (!form.title) newErrors.title = "Title required";

    // ✅ TipTap empty check
    if (!form.description || form.description === "<p></p>")
      newErrors.description = "Description required";

    if (!form.content) newErrors.content = "Content required";
    if (!form.category) newErrors.category = "Category required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (!validate()) return;

    const formData = new FormData();

    Object.entries(form).forEach(([key, value]) => {
      formData.append(key, value);
    });

    if (file) {
      formData.append("image", file);
    }

    const res = await fetch("/api/blogswithimg", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    if (!res.ok) {
      setMessage(data.message);
      return;
    }

    // ✅ Reset
    setMessage("✅ Post Created");

    setForm({
      id: "",
      slug: "",
      title: "",
      description: "",
      content: "",
      category: "",
    });

    setFile(null);
    setErrors({});

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="id" value={form.id} onChange={handleChange}  placeholder="enter id" />
      <p>{errors.id}</p>

      <input name="slug" value={form.slug} onChange={handleChange}  placeholder="Slug" />
      <p>{errors.slug}</p>

      <input name="title" value={form.title} onChange={handleChange}  placeholder="Title" />
      <p>{errors.title}</p>

      {/* ✅ TipTap Editor */}
      <TiptapEditor
        value={form.description}
        onChange={handleEditorChange}
      />
      <p>{errors.description}</p>

      <textarea
        name="content"
        value={form.content}
        onChange={handleChange}
         placeholder="Content"
      />
      <p>{errors.content}</p>

      <input
        name="category"
        value={form.category}
        onChange={handleChange}
         placeholder="Category"
      />
      <p>{errors.category}</p>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
      />

      <button type="submit">Submit</button>
      

      {message && <p>{message}</p>}
    </form>
  );
}