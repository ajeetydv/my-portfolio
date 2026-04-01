"use client";

import { useState } from "react";

export default function CreatePost() {
  const [form, setForm] = useState({
    id: "",
    slug: "",
    title: "",
    description: "",
    content: "",
    category: "",
  });

  const [errors, setErrors] = useState<any>({});
  const [message, setMessage] = useState("");

  // handle input
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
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

  // submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          id: Number(form.id),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message);
        return;
      }

      setMessage("✅ Post Created Successfully");
      setForm({
        id: "",
        slug: "",
        title: "",
        description: "",
        content: "",
        category: "",
      });
      setErrors({});
    } catch (error) {
      setMessage("❌ Something went wrong");
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "500px" }}>
      <h2>Create Post</h2>

      <form onSubmit={handleSubmit}>
        <input name="id" placeholder="ID" value={form.id} onChange={handleChange} />
        <p>{errors.id}</p>

        <input name="slug" placeholder="Slug" value={form.slug} onChange={handleChange} />
        <p>{errors.slug}</p>

        <input name="title" placeholder="Title" value={form.title} onChange={handleChange} />
        <p>{errors.title}</p>

        <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} />
        <p>{errors.description}</p>

        <textarea name="content" placeholder="Content" value={form.content} onChange={handleChange} />
        <p>{errors.content}</p>

        <input name="category" placeholder="Category" value={form.category} onChange={handleChange} />
        <p>{errors.category}</p>

        <br />
        <button type="submit">Submit</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}