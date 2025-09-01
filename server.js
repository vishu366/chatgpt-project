require('dotenv').config();
const app = require('./src/app');
const port = 3000;
const connectionsocket = require('./src/sockets/socket')
const httpserver = require('http').createServer(app)

const connectDB = require('./src/db/db')
connectionsocket(httpserver)
connectDB();

httpserver.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
