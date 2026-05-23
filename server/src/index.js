import dotenv from 'dotenv'
import express, { json } from 'express'
import cors from 'cors'
import {connectDB} from './config/db.js'
import { connectRedis, redisClient } from './config/redis.js'

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'healthy', timestamp: new Date() })
})

const PORT = process.env.PORT || 8000

const startApp = async () => {
    try {

        await connectDB()
        await connectRedis()
        
        app.listen(PORT, () => {
            console.log(`🚀 Gateway Server securely running on port ${PORT}`)
        })
    } catch (error) {
        console.error("❌ Critical server boot failure:")
        console.error(error)
    }
}

startApp()