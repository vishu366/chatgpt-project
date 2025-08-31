const { Server } = require("socket.io");
const cookie = require("cookie");
const jwt = require("jsonwebtoken");
const userModel = require("../models/user.models");

async function serverconnect(httpserver) {
  const io = new Server(httpserver);

  // socket middleware//

  io.use(async (Socket, next) => {
    const cookies = cookie.parse(Socket.handshake.headers?.cookie || "");

    if (!cookies.token) {
      return next(new Error("authencation failed token is invalid"));
    }

    try {
      const decoded = jwt.verify(cookies.token, process.env.JWT_SECRET);

      const user = await userModel.findById(decoded.id);

      if (!user) {
        return next(new Error("User not found"));
      }
      Socket.user = user;
      next()
    } catch (error) {
      return next(new Error("Invalid token"));
    }
  });

  io.on("connection", (sokect) => {
    console.log(" a user connected", sokect.user);

    sokect.on('disconnect', ()=>{
      console.log('a user disconnected');

      sokect.on('ai-message', async(data)=>{
        console.log(data);
        
      })
      
    })
  });
}

module.exports = serverconnect;
