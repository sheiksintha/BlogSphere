"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import api from "../../../../lib/api";

interface Blog {
  id: number;
  title: string;
  description: string;
  image: string | null;
  publish_date: string;
}

export default function EditBlogClient({ id }: { id: string }) {
  const router = useRouter();

  const [blog, setBlog] = useState<Blog | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [publishDate, setPublishDate] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get(`/blogs/${id}`)
      .then((response) => {
        const data = response.data.data;
        setBlog(data);
        setTitle(data.title);
        setDescription(data.description);
        setPublishDate(data.publish_date.slice(0, 10));
      })
      .catch(() => setError("Unable to load blog."));
  }, [id]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    if (!title.trim() || !description.trim() || !publishDate) {
  setError("Title, description, and publish date are required.");
  return;
}

    const formData = new FormData();
    formData.append("_method", "PUT");
    formData.append("title", title);
    formData.append("description", description);
    formData.append("publish_date", publishDate);

    if (image) {
      formData.append("image", image);
    }

    try {
      setSaving(true);

      await api.post(`/blogs/${id}`, formData, {
        headers: { Accept: "application/json" },
      });

      alert("Blog updated successfully!");
      router.push(`/blogs/${id}`);
    } catch (err: any) {
      if (err.response?.data?.errors) {
        setError(Object.values(err.response.data.errors).flat().join(" "));
      } else {
        setError("Unable to update blog. Please try again.");
      }
    } finally {
      setSaving(false);
    }
  };

  if (!blog) {
    return <main className="container"><p>{error || "Loading blog..."}</p></main>;
  }

  return (
    <main>
      <nav className="navbar">
        <div className="logo">BlogSphere.</div>
        <Link href={`/blogs/${id}`} className="nav-link">Back</Link>
      </nav>

      <div className="container">
        <section className="hero">
          <h1>Edit Blog</h1>
          <p>Update your blog post details.</p>
        </section>

        <form className="blog-form" onSubmit={handleSubmit}>
          <label>Blog Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <label>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={6}
            required
          />

          <label>Publish Date</label>
          <input
            type="date"
            value={publishDate}
            onChange={(e) => setPublishDate(e.target.value)}
            required
          />

          <label>Current Image</label>
          {blog.image && (
            <img
              src={`http://127.0.0.1:8000/storage/${blog.image}`}
              alt={blog.title}
              className="details-image"
            />
          )}

          <label>Choose New Image (Optional)</label>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => setImage(e.target.files?.[0] || null)}
          />

          <p className="form-hint">Maximum image size: 2 MB.</p>

          {error && <p className="form-error">{error}</p>}

          <button className="submit-btn" type="submit" disabled={saving}>
            {saving ? "Updating..." : "Update Blog"}
          </button>
        </form>
      </div>
    </main>
  );
}
