import type { NextApiRequest, NextApiResponse } from 'next'
import { prisma } from '@/lib/prisma'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const { steps } = req.query
    const all = await prisma.sequenceScenario.findMany()

    if (!all || all.length === 0) {
      return res.status(200).json(null)
    }

    if (steps) {
      const filtered = all.filter(
        (s) => s.steps.length === parseInt(String(steps), 10)
      )
      if (filtered.length) {
        const pick = filtered[Math.floor(Math.random() * filtered.length)]
        return res.status(200).json(pick)
      }
    }

    const pick = all[Math.floor(Math.random() * all.length)]
    res.status(200).json(pick)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Internal Server Error' })
  }
}
