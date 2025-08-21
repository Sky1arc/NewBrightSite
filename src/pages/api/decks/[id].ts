import type { NextApiRequest, NextApiResponse } from 'next'
import { prisma } from '@/lib/prisma'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query as { id: string }
  try {
    if (req.method === 'GET') {
      const deck = await prisma.deck.findUnique({ where: { id }, include: { cards: true } })
      if (!deck) return res.status(404).json({ error: 'Not found' })
      return res.status(200).json(deck)
    }
    res.setHeader('Allow', ['GET'])
    res.status(405).end(`Method ${req.method} Not Allowed`)
  } catch (e) {
    console.error(e)
    res.status(500).json({ error: 'Server error' })
  }
}
