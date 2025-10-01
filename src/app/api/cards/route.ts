import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const cards = await prisma.card.findMany({
      include: { deck: true },
    })
    return NextResponse.json(cards)
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const { name, slug, deckId } = await req.json()
    const card = await prisma.card.create({
      data: { name, slug, deckId },
    })
    return NextResponse.json(card, { status: 201 })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
