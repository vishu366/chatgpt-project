const chatMOdel = require('../models/chat.models');


async function chatuser(req,res){
    const {title} = req.body;
    const user = req.user;

    const chat = await chatMOdel.create({
        user: user._id,
        title
    })

    res.status(201).json({
        _id: chat.id,
        title: chat.title,
        lastactivity: chat.lastactivity,
        user: chat.user
    })
}

module.exports = chatuser