const express = require('express')
const cors = require ('cors')
const connectDB = require('./config/database')
const App = express()
const router = require('./routes/AuthRoutes')

connectDB()

App.use(cors())
App.use(express.json())
App.use('/Api/auth', router)

const PORT = 7000
App.listen(PORT, () => console.log(`Your App is running on http://localhost:${PORT}`))