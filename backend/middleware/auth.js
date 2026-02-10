const User = require('../modles/User.js')

const jwt = require('jsonwebtoken')

export const protect = async(req, res, next)=>{
    let token;

    if(req.handers.authorization && req.handers.authorization.starsWith("Beare")){
     try {
        token = req.handers.authorization.split(" ")[1]

      const decoded = jwt.verify(token, process.env.JWT_SECRET)
      req.user = await User.findById(decoded.id).select("password");

      return next()
     } catch (error) {
      console.log(error
      
      );
      
     }
    }
    return res.status(401).json({meassage:'Not authrozation token'})
}

// Authorization 