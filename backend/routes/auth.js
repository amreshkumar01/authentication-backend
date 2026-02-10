const express = require('express')
const User = require('../modles/User.js')
const protect = require('../middleware/auth.js')
const jwt  = require('jsonwebtoken')
const router = express.Router()

//Register
router.post('/register', async(req, res)=>{
    const {name, email, password} = req.body;

   try {
     if(!name || !email || !password){
        return res.status(200).json({meassage:'Please fill all the fileds'})
     }
     const userExists = await User.findOne({email});
     if(userExists){
        res.status(400).json({meassage:'User already exits'})
     }

     const user = await User.create({name, email, password})
     const token = gernerateToken(user._id)
     res.status(201).json({
        id: user._id,
        name:user.name,
        email:user.email
     })
   } catch (error) {
    res.status(5000).json({meassage:'Server error'})
   }
})

//Login here
router.post('/login',async(req, res)=>{
    const {email,password} = req.body
    try {
        if(!email || !password){
        return res.status(200).json({meassage:'Please fill all the fileds'})
     }
     const user = await User.findOne({email})

     if(!user || !(await user.matchPassword(password)))
         res.status(401).json({meassage:'User already exits'})


      res.status(200).json({
        id:user_id,
        name:user.name,
        email:user.email
      })

    } catch (error) {
        res.status(500).json({meassage:'Server error'})
    }
})


router.get("/me",protect, async(req, res)=>{
    res.status(200).json(req.user)
})

const gernerateToken = (id) =>{
   return jwt.sign({id}, process.env.JWT_SECERET, {expiresIn:"30d"})
}
module.exports = router