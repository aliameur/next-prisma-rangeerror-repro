import { prisma } from "@/lib/prisma";

async function main() {
  const TOTAL = 10000;
  const BATCH_SIZE = 1000;
  const batches = TOTAL / BATCH_SIZE;

  console.log(`Seeding ${TOTAL} Post rows in ${batches} batches...`);

  for (let b = 0; b < batches; b++) {
    const batchStart = b * BATCH_SIZE;

    const data = Array.from({ length: BATCH_SIZE }, (_, i) => {
      const idx = batchStart + i;

      return {
        title: `Seeded post ${idx}`,
        content: `This is the content for seeded post number ${idx}. It is only here to create a large dataset for the repro.`,
        author: `Author_${idx % 50}`,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
    });

    await prisma.post.createMany({ data });
    console.log(`Inserted batch ${b + 1}/${batches}`);
  }

  console.log("Done seeding!");
}

main()
  .catch((err) => {
    console.error("Seed error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
