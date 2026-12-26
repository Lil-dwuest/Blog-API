

const express = require("express");


const { 
 getAllArticle, 
 getArticleBySearch,
 postArticle,
 getArticleById, 
 updateArticleById, 
 deleteArticleById 
} = require("../controllers/article.controller");

const requireAuth = require('../middlewares/requireAuth');


const router = express.Router()

router.use(requireAuth);

router.post("/articles", postArticle);

router.get("/search", getArticleBySearch);

router.get("/articles", getAllArticle);

router.get("/articles/:id", getArticleById);

router.put("/articles/:id", updateArticleById);

router.delete("/articles/:id", deleteArticleById);

module.exports = router;