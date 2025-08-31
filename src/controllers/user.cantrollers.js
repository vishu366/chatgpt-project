const userModel = require('../models/user.models');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

async function registeruer(req,res){
    const {fullname:{firstname, lastname},email, password } = req.body;

    const existuser = await userModel.findOne({
        email
    })
    if(existuser){
        return res.status(400).send({
            message: "User already exists"
        })
    }

    const hashedpassword = await bcrypt.hash(password,10);



    const user = await userModel.create({
        fullname:{
            firstname,
            lastname
        },
        email,
        password:hashedpassword
    })

    const token = jwt.sign({
        id:user._id,
        email: user.email
    }, process.env.JWT_SECRET, {
        expiresIn: '1d'
    })

    res.cookie("token", token)

    res.status(201).send({
        user
       
    })

}

async function loginuser(req,res){
    const {email, password} = req.body;
    
    const user = await userModel.findOne({
        email
    })
    if(!user){
        return res.status(409).json({
            message:"username and password is invalid"
        })
    }

    const existpassword = await bcrypt.compare(password, user.password)

    if(!existpassword){
       return res.status(409).json({
            message:"username and password is invalid"
        })
    }

    const token = jwt.sign({id:user._id}, process.env.JWT_SECRET,)
    res.cookie("token", token);

    res.status(200).json({
        message:"data fetch sucessfully",
        user:{
            email:user.email,
            password: user.password
        }
    })
}

module.exports ={
    registeruer,
    loginuser
}