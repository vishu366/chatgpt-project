const express = require('express');

const app = express();
const cookieparser = require('cookie-parser');


app.use(express.json())
app.use(cookieparser())


const Authrouter = require('./routes/user.routes');
const chatRouter = require('./routes/chat.routes')

app.use('/api/auth', Authrouter);
app.use('/api/chat', chatRouter)


module.exports = app;