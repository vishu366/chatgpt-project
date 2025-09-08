const { Server } = require("socket.io");
const cookie = require("cookie");
const jwt = require("jsonwebtoken");
const userModel = require("../models/user.models");
const {genratecaption, genratevector} = require("../services/ai.service");
const messageModel = require('../models/message.model');
const { createMemory } = require("../services/pinecone.service");

async function connectionsoket(httpserver) {
  const io = new Server(httpserver);

  io.use(async (Socket, next) => {
    const cookies = cookie.parse(Socket.handshake.headers?.cookie || "");

    if (!cookies.token) {
      return next(new Error("Authtication falied invalid token"));
    }

    try {
      const decoded = jwt.verify(cookies.token, process.env.JWT_SECRET);

      const user = await userModel.findById(decoded.id);

      if (!user) {
        return next(new Error("user not found"));
      }

      Socket.user = user;
      next();
    } catch (error) {
      return next(new Error("Invalid token", error));
    }

    io.on("connection", (Socket) => {
      console.log("a user connected");

      Socket.on("disconnect", () => {
        console.log("a user disconnected");
      });
      Socket.on('api-message', async(data)=>{
        console.log(data);

        // await messageModel.create({
        //   chat:data.chat,
        //   user:Socket.user._id,
        //   content:data.content,
        //   role:"user"

        // })

        const chathistory = await messageModel.find({
          chat:data.chat
        })

        const vectors = await genratevector(data.content)

        await createMemory({
          vectors,
          messageId: "2255887",
          metadata:{
            chat:data.chat,
            user: Socket.user._id
          }
        })

        

        console.log('chat history', chathistory.map((item)=>{
          return {
            role:item.role,
            parts:[{text: item.content}]
          }
        }));
        



        const response = await genratecaption(data.content)
        // await messageModel.create({
        //   chat:data.chat,
        //   user:Socket.user._id,
        //   content:response,
        //   role:"model"

        // })

        Socket.emit('ai-message-response', {
          content:response,
          chat:data.chat
        })
        
      })
    });
  });
}

module.exports = connectionsoket;
