const Joi = require("joi")

const ArticleModel = require("../models/article.model");

const postArticle = async (req, res, next) => {
 const articleSchema = Joi.object({
  title: Joi.string().min(5).required(),
  content: Joi.string().min(20).required(),
  comment: Joi.string().min(5).optional(),
 });

 
 const {error, value} = articleSchema.validate(req.body);
 
 if (error) {
  return res.status(400).json({
     message: error.details[0].message,
  });
 }

try {
  const {title, content, comment, author} = value

  const newArticle = new ArticleModel({
    title: req.body.title,
    content: req.body.content,
    comment: req.body.comment,
    author: req.user._id,
  });
  await newArticle.save();

  res.status(200).json({
   message: "Article Created",
   data: newArticle
  });
 } catch (error) {
  next(error);
 }
};

const getArticleBySearch = async (req, res, next) => {
  try {
    const { title } = req.query;

    if (!title) {
      return res.status(400).json({
        message: "Please provide a search term"
      });
    }

    const todos = await Todo.find({
      title: ({ })
    })

    res.status(200).json({
      //message: "Search",
      count: todos.length,
      data: todos
    });

  } catch (error) {
    next(error);
  }
};

const getAllArticle = async (req, res, next) => {
 const { limit = 10, page = 1} = req.query;

 const skip = (page -1) * limit;
 try{
  console.log(req.user);
  const articles = await ArticleModel.find({}).sort({createdAt: -1}).limit(limit).skip(skip).populate("author", "name _id email")

  return res.status(200).json({
   message: "Articles fetched",
   data: articles
  })
 } catch(error) {
  console.error(error);
  next(error);
 };
};

const getArticleById = async (req, res, next) => {
 try {
  const article = await ArticleModel.findById(req.params.id)

  if (!article) {
   return res.status(404).json({
    message: `article with ${req.params.id} not found`
   });
  }

  return res.status(200).json({
   message: 'article found',
   data: article
  });
 } catch (error) {
  console.error(error);
  next(error);
 }
};

const updateArticleById = async (req, res, next) => {
 const articleSchema = Joi.object({
  title: Joi.string().min(5).optional(),
  content: Joi.string().min(20).optional(),
  comment: Joi.string().min(5).optional(),
  author: Joi.string().optional().optional()
 });

 const { error, value } = articleSchema.validate(req.body);
 if (error) {
  return res.status(400).json('Please provide article title and content');
 }
 try {
  const updatedArticle = await ArticleModel.findByIdAndUpdate(
   req.params.id,
   { ...value },
   {
    new: true,
    runValidators: true,
   }
  );

  if (!updatedArticle) {
   return res.status(404).json({
    message: "article not found",
    data: updatedArticle
   });
  }

  return res.status(200).json({
    message: "article updated",
    data: updatedArticle,
   });

 } catch (error) {
  next();
 }
};

const deleteArticleById = async (req, res, next) => {
 try {
  const article = await ArticleModel.findByIdAndDelete(req.params.id)

  if (!article) {
   return res.status(202).json({
    message: 'Article not found',
   });
  }

  res.status(200).json('Article deleted');

 } catch (error) {
  next()
 }
}

module.exports = ({
  postArticle,
  getArticleBySearch,
  getAllArticle,
  getArticleById,
  updateArticleById,
  deleteArticleById
});
