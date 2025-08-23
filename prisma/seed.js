const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Upsert decks
  const decks = await Promise.all([
    prisma.deck.upsert({ where: { name: "Cognitive Skills" }, update: {}, create: { name: "Cognitive Skills" } }),
    prisma.deck.upsert({ where: { name: "Motor Skills" }, update: {}, create: { name: "Motor Skills" } }),
    prisma.deck.upsert({ where: { name: "Sensory Processing" }, update: {}, create: { name: "Sensory Processing" } }),
    prisma.deck.upsert({ where: { name: "Social Skills" }, update: {}, create: { name: "Social Skills" } }),
    prisma.deck.upsert({ where: { name: "Emotional Regulation" }, update: {}, create: { name: "Emotional Regulation" } }),
    prisma.deck.upsert({ where: { name: "Self-Care Task" }, update: {}, create: { name: "Self-Care Task" } }),
  ]);

  const [cognitive, motor, sensory] = decks;

  // Cognitive cards with gameType
  await prisma.card.createMany({
    data: [
      { title: "Memory 2x2 Card", gameType: "memory-2x2", deckId: cognitive.id },
      { title: "Memory 4x4 Card", gameType: "memory-4x4", deckId: cognitive.id },
      { title: "Memory 6x6 Card", gameType: "memory-6x6", deckId: cognitive.id },
      { title: "Patterns Card", gameType: "patterns", deckId: cognitive.id },
      { title: "Color-shape-match Card", gameType: "color-shape-match", deckId: cognitive.id },
      { title: "Sequence-2 Card", gameType: "sequence-2", deckId: cognitive.id },
      { title: "Sequence-3 Card", gameType: "sequence-3", deckId: cognitive.id },
      { title: "Sort-category Card", gameType: "sort-category", deckId: cognitive.id },
      { title: "Sort-size Card", gameType: "sort-size", deckId: cognitive.id },
      { title: "Story-sequence", gameType: "story-sequence", deckId: cognitive.id },
    ],
    skipDuplicates: true,
  });

  // You can continue adding Motor and Sensory cards similarly, depending on your schema
  // Example:
  // await prisma.card.createMany({ data: [...], skipDuplicates: true });
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
