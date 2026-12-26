const Joi = require('joi');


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
};

module.exports = {
 postArticle,
 updateArticleById,
}