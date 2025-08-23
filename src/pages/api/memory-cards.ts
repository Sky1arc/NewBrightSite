import type { NextApiRequest, NextApiResponse } from 'next'
import { prisma } from '@/lib/prisma'

function sample<T>(arr: T[], n: number): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a.slice(0, n)
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const { pairs = '8' } = req.query
    const all = await prisma.memoryCard.findMany()

    if (!all || all.length === 0) {
      return res.status(200).json([])
    }

    const p = Math.min(
      parseInt(String(pairs), 10) || 8,
      Math.floor(all.length / 2)
    )

    const chosen = sample(all, p)
    res.status(200).json(chosen)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Internal Server Error' })
  }
}
