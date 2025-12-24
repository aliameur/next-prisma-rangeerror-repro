import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

export default async function FullPage() {
  const posts = await prisma.post.findMany(); // should return ~10k rows

  console.log("[PAGE] len:", posts.length);

  const first = posts[0];

  console.log("[PAGE] own keys:", Object.keys(first));
  console.log("[PAGE] own names:", Object.getOwnPropertyNames(first));
  console.log(
    "[PAGE] descriptors:",
    Object.fromEntries(
      Object.getOwnPropertyNames(first).map((k) => [
        k,
        Object.getOwnPropertyDescriptor(first, k),
      ])
    )
  );

  for (const [k, v] of Object.entries(first)) {
    console.log(
      "[PAGE] field",
      k,
      "typeof",
      typeof v,
      "tag",
      Object.prototype.toString.call(v)
    );
  }

  return <div>ok</div>;
}
