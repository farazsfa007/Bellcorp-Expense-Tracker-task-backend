const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const connectDB = require('./config/db')
const authRoutes = require('./routes/auth')
const transactionRoute = require('./routes/transactions')

dotenv.config()

connectDB();

const app = express();

app.use(express.json())
app.use(cors());

app.use('/api/auth', authRoutes)
app.use('/api/transaction', transactionRoute)

app.get('/',(req,res) =>{
    res.send('Api Runnin....')
})

const Port = process.env.PORT || 5000

app.listen(Port,() => {
    console.log(`Server is Running On Port: ${Port}`)
})