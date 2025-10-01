import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const decks = await prisma.deck.findMany({
      include: { cards: true },
    })
    return NextResponse.json(decks)
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const { name, type } = await req.json()
    const deck = await prisma.deck.create({
      data: { name, type },
    })
    return NextResponse.json(deck, { status: 201 })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
