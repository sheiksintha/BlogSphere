import { Suspense } from "react";
import BlogDetailsClient from "./blog-details-client";

export default function BlogDetails() {
  return (
    <Suspense fallback={<main className="container">Loading blog...</main>}>
      <BlogDetailsClient />
    </Suspense>
  );
}
