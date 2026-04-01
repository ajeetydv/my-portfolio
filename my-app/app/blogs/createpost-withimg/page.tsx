"use client";

import { useState, useRef } from "react";

export default function CreatePost() {
  const [form, setForm] = useState({
    id: "",
    slug: "",
    title: "",
    description: "",
    content: "",
    category: "",
  });

  const [file, setFile] = useState<File | null>(null);
    const [errors, setErrors] = useState<any>({});
  const [message, setMessage] = useState("");

  const fileInputRef = useRef<HTMLInputElement | null>(null); // ✅ NEW

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: any) => {
    setFile(e.target.files[0]);
  };

  // ✅ client validation
  const validate = () => {
    const newErrors: any = {};

    if (!form.id) newErrors.id = "ID is required";
    else if (isNaN(Number(form.id))) newErrors.id = "ID must be a number";

    if (!form.slug) newErrors.slug = "Slug is required";
    else if (!/^[a-z0-9-]+$/.test(form.slug))
      newErrors.slug = "Only lowercase letters, numbers, hyphens allowed";

    if (!form.title) newErrors.title = "Title is required";
    else if (form.title.length < 5)
      newErrors.title = "Minimum 5 characters required";

    if (!form.description) newErrors.description = "Description required";
    else if (form.description.length < 10)
      newErrors.description = "Minimum 10 characters required";

    if (!form.content) newErrors.content = "Content required";

    if (!form.category) newErrors.category = "Category required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };


  const handleSubmit = async (e: any) => {
    e.preventDefault();
     if (!validate()) return;

    const formData = new FormData();

    formData.append("id", form.id);
    formData.append("slug", form.slug);
    formData.append("title", form.title);
    formData.append("description", form.description);
    formData.append("content", form.content);
    formData.append("category", form.category);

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

    setMessage("✅ Post Created with Image");
    setForm({
        id: "",
        slug: "",
        title: "",
        description: "",
        content: "",
        category: "",
      });
      setErrors({});

       // ✅ reset actual file input UI
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="id" value={form.id} placeholder="ID" onChange={handleChange} />
      <p>{errors.id}</p>

      <input name="slug" value={form.slug} placeholder="Slug" onChange={handleChange} />
        <p>{errors.slug}</p>

      <input name="title" value={form.title} placeholder="Title" onChange={handleChange} />
      <p>{errors.title}</p>

      <textarea name="description" value={form.description} placeholder="Description" onChange={handleChange} />
      <p>{errors.description}</p>

      <textarea name="content" value={form.content} placeholder="Content" onChange={handleChange} />
      <p>{errors.content}</p>

      <input name="category" value={form.category} placeholder="Category" onChange={handleChange} />
      <p>{errors.category}</p>

      {/* ✅ File Upload */}
      <input type="file"  ref={fileInputRef} accept="image/*" onChange={handleFileChange} />

      <button type="submit">Submit</button>

      {message && <p>{message}</p>}
    </form>
  );
}