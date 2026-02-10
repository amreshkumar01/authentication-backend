const express =require('express')
const connectDB = require('./config/db')
const authRoutes = require('./routes/auth.js')
require('dotenv').config()

const app = express()

app.use(express.json())
app.use('/api/users/register',authRoutes)

connectDB()
const PORT = process.env.PORT || 5000
app.get('/',async(req, res)=>{
    res.send('Hello mamresh')
})
app.listen(4000,()=>{
    console.log(`Sever is Ruing`,PORT);
    
})