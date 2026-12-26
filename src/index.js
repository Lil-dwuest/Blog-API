const dns = require('node:dns');

dns.setServers(['8.8.8.8', '8.8.4.4']);

const express = require("express");
const cors = require('cors');
const RequestLogger = require("./middlewares/logger");
const errorhandler = require("./middlewares/errorHandler");
const ArticleRoutes = require("./routes/article.route");

const UserRoutes = require('./routes/user.route');

const app = express();


app.use(cors("*"));
app.use(express.json());

app.use(RequestLogger);

app.use('/api', ArticleRoutes);
app.use('/api/users/auth/', UserRoutes);

app.use(errorhandler);






module.exports = app