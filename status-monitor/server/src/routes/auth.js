import { Router } from 'express'
import jwt from 'jsonwebtoken'

export const authRouter = Router()

authRouter.post('/login', (req, res) => {
  const { password } = req.body || {}

  if (!password || password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Incorrect password' })
  }

  const token = jwt.sign({ role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '7d' })
  res.json({ token })
})
