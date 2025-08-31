const jwt = require('jsonwebtoken');
const userModel = require('../models/user.models')

async function authuser(req,res,next){
    const {token} = req.cookies;
    if(!token){
        return res.status(409).json({
            message:"unauthorise token"
        })
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        const user = await userModel.findById(
            decoded.id
            
        )

        req.user = user;
        next()
        
    } catch (error) {
        console.log(error);
        
        
    }
}


module.exports = {
    authuser
}