
"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import api from "../../../lib/api";

export default function CreateBlog() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [publishDate, setPublishDate] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const clearForm = () => {
  setTitle("");
  setDescription("");
  setPublishDate("");
  setImage(null);
  setError("");

  if (fileInputRef.current) {
    fileInputRef.current.value = "";
  }
};

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!image) {
      setError("Please select an image.");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("publish_date", publishDate);
    formData.append("image", image);

    try {
      setSaving(true);

      await api.post("/blogs", formData, {
        headers: { Accept: "application/json" },
      });
      alert("Blog created successfully!");
      clearForm();
      router.push("/");
    } catch (err: any) {
      if (err.response?.data?.errors) {
        setError(
          Object.values(err.response.data.errors).flat().join(" ")
        );
      } else {
        setError("Unable to create blog. Please try again.");
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <main>
      <nav className="navbar">
        <div className="logo">BlogSphere.</div>
       <Link
  href="/"
  className="nav-link"
  onClick={clearForm}
>
  Home
</Link>
      </nav>

      <div className="container create-layout">
        <section className="create-intro">
          <span className="intro-label">YOUR CREATIVE SPACE</span>

          <h1>Share Your Story.</h1>

          <p>
            Every great idea deserves to be shared.
            Write your thoughts, publish your stories,
            and inspire readers.
          </p>

          <div className="intro-features">
            <p>✦ Create meaningful content</p>
            <p>✦ Share your knowledge</p>
            <p>✦ Inspire the community</p>
          </div>
        </section>

        <section className="create-form-section">
          <h2>Create New Blog</h2>

          <p className="form-subtitle">
            Fill in the details to publish your story.
          </p>

          <form className="blog-form" onSubmit={handleSubmit}>
            <label>Blog Title</label>
            <input
              type="text"
              placeholder="Enter blog title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <label>Description</label>
            <textarea
              placeholder="Write your blog description..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows={6}
            />

            <label>Publish Date</label>
            <input
              type="date"
              value={publishDate}
              onChange={(e) => setPublishDate(e.target.value)}
              required
            />

            <label>Blog Image</label>
            
            <input
  ref={fileInputRef}
  type="file"
  accept="image/jpeg,image/png,image/webp"
  onChange={(e) => setImage(e.target.files?.[0] || null)}
  required
/>

            <p className="form-hint">
              Maximum image size: 2 MB.
            </p>

            {error && <p className="form-error">{error}</p>}

            <button
              className="submit-btn"
              type="submit"
              disabled={saving}
            >
              {saving ? "Publishing..." : "Publish Blog"}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
