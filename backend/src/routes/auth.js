import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const router = Router()

router.post('/register', async (req, res) => {
  try {
    const { name, password, email, phone, profession } = req.body
    if (!name || !password || !email || !phone || !profession) {
      return res.status(400).json({ message: 'All fields are required' })
    }
    const existing = await User.findOne({ email })
    if (existing) return res.status(409).json({ message: 'Email already registered' })
    const passwordHash = await bcrypt.hash(password, 10)
    const user = await User.create({ name, passwordHash, email, phone, profession })
    return res.status(201).json({ user: user.toPublic(), message: 'Registered successfully' })
  } catch (err) {
    return res.status(500).json({ message: 'Registration failed', error: err.message })
  }
})

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email })
    if (!user) return res.status(401).json({ message: 'Invalid credentials' })
    const ok = await bcrypt.compare(password, user.passwordHash)
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' })
    const token = jwt.sign({ sub: user._id.toString() }, process.env.JWT_SECRET || 'dev', { expiresIn: '7d' })
    return res.json({ token, user: user.toPublic() })
  } catch (err) {
    return res.status(500).json({ message: 'Login failed', error: err.message })
  }
})

export default router


