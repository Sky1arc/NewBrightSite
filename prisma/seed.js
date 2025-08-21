
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  await prisma.card.createMany({
    data: [
      { value: "🍎", type: "fruit" },
      { value: "🍌", type: "fruit" },
      { value: "🚗", type: "vehicle" },
      { value: "✈️", type: "vehicle" },
    ]
  })
}

main()
  .catch(e => console.error(e))
  .finally(async () => {
    await prisma.$disconnect()
  })
    