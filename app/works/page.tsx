import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

export default async function WorksPage() {
  const posts = await prisma.post.findMany({
    take: 2000,
  });

  console.log("[PAGE] len:", posts.length);

  return <div>ok</div>;
}
