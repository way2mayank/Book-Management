import Joi from "joi";

const createReviewValidation = Joi.object({
  rating: Joi.number()
  .min(1)
  .max(5)
  .precision(1)
  .required(),

  comment: Joi.string()
    .trim()
    .max(1000)
    .allow("")
    .optional(),
});

const updateReviewValidation = Joi.object({
  rating: Joi.number()
  .min(1)
  .max(5)
  .precision(1)
  .required(),

  comment: Joi.string()
    .trim()
    .max(1000)
    .allow(""),
}).min(1);


export { createReviewValidation, updateReviewValidation };