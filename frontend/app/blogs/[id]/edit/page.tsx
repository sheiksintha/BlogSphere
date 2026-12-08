import EditBlogClient from "./edit-blog-client";
export const instant = false;
export default async function EditBlogPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <EditBlogClient id={id} />;
}
