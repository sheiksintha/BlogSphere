
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "../lib/api";


interface Blog {
  id: number;
  title: string;
  description: string;
  image: string | null;
  publish_date: string;
}

export default function Home() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/blogs")
      .then((response) => setBlogs(response.data.data))
      .catch((error) => console.error("Error fetching blogs:", error))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main>
      <nav className="navbar">
        <div className="logo">BlogSphere.</div>
        <Link href="/blogs/create" className="nav-link">
          + Create Blog
        </Link>
      </nav>

      <div className="container">
        <section className="hero">
          <h1>Discover Amazing Stories</h1>
          <p>Explore ideas, share knowledge, and express yourself.</p>
        </section>

        {loading ? (
          <p>Loading blogs...</p>
        ) : blogs.length === 0 ? (
          <div className="empty-message">
            No blog posts available. Create your first blog!
          </div>
        ) : (
          <div className="blog-grid">
            {blogs.map((blog) => (
              <article className="blog-card" key={blog.id}>
  {blog.image && (
    <img
      src={`http://127.0.0.1:8000/storage/${blog.image}`}
      alt={blog.title}
      className="blog-image"
    />
  )}

  <h2>{blog.title}</h2>
                <p>{blog.description}</p>
                <p>Published: {blog.publish_date.slice(0, 10)}</p>
                <Link href={`/blogs/${blog.id}`} className="nav-link">
                  Read More
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
