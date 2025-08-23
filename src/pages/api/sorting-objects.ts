import type { NextApiRequest, NextApiResponse } from 'next'
import { prisma } from '@/lib/prisma'

// Helper to shuffle and pick n elements
function sample(arr: any[], n: number) {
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
    const { categories, size = '8' } = req.query
    const where = categories
      ? { category: { in: String(categories).split(',') } }
      : {}
    const all = await prisma.sortingObject.findMany({ where })
    const n = Math.min(parseInt(String(size), 10) || 8, all.length)
    res.status(200).json(sample(all, n))
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Internal Server Error' })
  }
}
