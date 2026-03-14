const Joi = require("joi");
const addGalleryValidation = Joi.object({
  title: Joi.string().min(3).required(),

});
module.exports = { addGalleryValidation };
