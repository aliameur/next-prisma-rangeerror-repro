import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

export default async function MinimalPage() {
  const posts = await prisma.post.findMany(); // ~10k rows

  console.log("[PAGE] len:", posts.length);

  return <div>ok</div>;
}
