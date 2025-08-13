import type { NextApiRequest, NextApiResponse } from 'next'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query
  try {
    if (req.method === 'GET') {
      const deck = await prisma.deck.findUnique({ where: { id: String(id) }, include: { cards: true } })
      if (!deck) return res.status(404).json({ error: 'Not found' })
      return res.status(200).json(deck)
    }

    if (req.method === 'DELETE') {
      await prisma.deck.delete({ where: { id: String(id) } })
      return res.status(204).end()
    }

    res.setHeader('Allow', ['GET', 'DELETE'])
    res.status(405).end(`Method ${req.method} Not Allowed`)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Server error' })
  }
}
