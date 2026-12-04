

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

router.post("/articles", requireAuth, postArticle);

router.get("/search", requireAuth, getArticleBySearch);

router.get("/articles", requireAuth, getAllArticle);

router.get("/articles/:id", requireAuth, getArticleById);

router.put("/articles/:id", requireAuth, updateArticleById);

router.delete("/articles/:id", requireAuth, deleteArticleById);

module.exports = router;