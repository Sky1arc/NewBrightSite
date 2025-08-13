import type { NextApiRequest, NextApiResponse } from 'next'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    if (req.method === 'GET') {
      const decks = await prisma.deck.findMany({ include: { cards: true }, orderBy: { createdAt: 'desc' } })
      return res.status(200).json(decks)
    }

    if (req.method === 'POST') {
      const { name, category } = req.body
      const deck = await prisma.deck.create({ data: { name, category } })
      return res.status(201).json(deck)
    }

    res.setHeader('Allow', ['GET', 'POST'])
    res.status(405).end(`Method ${req.method} Not Allowed`)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Server error' })
  }
}
