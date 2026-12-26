const dns = require('node:dns');
const app = require('./src');

dns.setServers(['8.8.8.8', '8.8.4.4']);

require("dotenv").config();

const connectDB = require("./src/config/connectDB");

const validateEnv = require("./src/validations/envValidator");

validateEnv();


const PORT = process.env.PORT || 3008;
app.listen(PORT, async () => {
 await connectDB();
 console.log(`Server is Listening on Port ${PORT}`);
});