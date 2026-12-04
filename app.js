const dns = require('node:dns');

dns.setServers(['8.8.8.8', '8.8.4.4']);

require("dotenv").config();
const express = require("express");
const cors = require('cors');
const connectDB = require("./database/connectDB");
const RequestLogger = require("./middlewares/logger");
const errorhandler = require('./middlewares/errorHandler');

const ArticleRoutes = require('./routes/article.route');
const UserRoutes = require('./routes/user.route');

const app = express();
const PORT = process.env.PORT || 3008;

connectDB(); 

app.use(cors("*"));
app.use(express.json());

app.use(RequestLogger);

app.use('/api', ArticleRoutes);
app.use('/api/users/', UserRoutes);

app.use(errorhandler);






app.listen(PORT, () => {
 console.log(`Server is Listening on Port ${PORT}`);
});