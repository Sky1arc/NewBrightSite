import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  const decks = [
    { name: "Cognitive Skills", category: "Cognitive" },
    { name: "Motor Skills", category: "Motor" },
    { name: "Sensory Processing", category: "Sensory" },
    { name: "Social Skills", category: "Social" },
    { name: "Emotional Regulation", category: "Emotional" },
    { name: "Self-Care Tasks", category: "Self-Care" },
  ]

  for (const deck of decks) {
    await prisma.deck.create({
      data: {
        name: deck.name,
        category: deck.category,
        cards: {
          create: [
            {
              title: `${deck.name} Activity 1`,
              description: `Example activity for ${deck.name}`,
              difficulty: 1
            },
            {
              title: `${deck.name} Activity 2`,
              description: `Another example activity for ${deck.name}`,
              difficulty: 2
            }
          ]
        }
      }
    })
  }

  console.log("Seed data created")
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect())
