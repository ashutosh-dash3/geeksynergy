import { Router } from 'express'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const router = Router()

function auth(req, res, next) {
  const header = req.headers.authorization || ''
  const token = header.startsWith('Bearer ') ? header.slice(7) : null
  if (!token) return res.status(401).json({ message: 'Missing token' })
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'dev')
    req.userId = payload.sub
    next()
  } catch {
    return res.status(401).json({ message: 'Invalid token' })
  }
}

router.get('/', auth, async (_req, res) => {
  const users = await User.find().sort({ createdAt: -1 })
  res.json({ users: users.map((u) => u.toPublic()) })
})

router.put('/:id', auth, async (req, res) => {
  const { name, phone, profession } = req.body
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { $set: { name, phone, profession } },
    { new: true }
  )
  if (!user) return res.status(404).json({ message: 'User not found' })
  res.json({ user: user.toPublic(), message: 'Updated' })
})

router.delete('/:id', auth, async (req, res) => {
  const deleted = await User.findByIdAndDelete(req.params.id)
  if (!deleted) return res.status(404).json({ message: 'User not found' })
  res.json({ message: 'Deleted' })
})

export default router


