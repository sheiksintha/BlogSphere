"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "../../../lib/api";
import { useParams } from "next/navigation";
import { useRouter } from "next/navigation";

interface Blog {
  id: number;
  title: string;
  description: string;
  image: string | null;
  publish_date: string;
}

export default function BlogDetailsClient() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();

  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get(`/blogs/${id}`)
      .then((response) => setBlog(response.data.data))
      .catch(() => setError("Blog post not found."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <main className="container"><p>Loading blog...</p></main>;
  }

  if (error || !blog) {
    return (
      <main className="container">
        <p>{error || "Blog post not found."}</p>
        <Link href="/" className="nav-link">Back to Home</Link>
      </main>
    );
  }
  const handleDelete = async () => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this blog?"
  );

  if (!confirmed) return;

  try {
    await api.delete(`/blogs/${id}`);
    alert("Blog deleted successfully!");
    router.push("/");
  } catch {
    alert("Unable to delete blog. Please try again.");
  }
};

  return (
    <main>
      <nav className="navbar">
        <div className="logo">BlogSphere.</div>
        <Link href="/" className="nav-link">Home</Link>
      </nav>

      <div className="container">
        <article className="details-card">
          {blog.image && (
            <img
              src={`http://127.0.0.1:8000/storage/${blog.image}`}
              alt={blog.title}
              className="details-image"
            />
          )}

          <h1>{blog.title}</h1>
          <p className="details-date">
            Published: {blog.publish_date.slice(0, 10)}
          </p>

          <div className="details-description">
            {blog.description}
          </div>
         <div className="blog-actions">
  <Link href={`/blogs/${id}/edit`} className="edit-btn">
    Edit Blog
  </Link>

  <button onClick={handleDelete} className="delete-btn">
    Delete Blog
  </button>

  <Link href="/" className="nav-link">
    Back to Home
  </Link>
</div>

         
        </article>
      </div>
    </main>
  );
}
