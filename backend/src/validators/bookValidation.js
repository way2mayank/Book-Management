import Joi from "joi";

const createBookValidation = Joi.object({
  title: Joi.string()
    .trim()
    .min(2)
    .max(200)
    .required(),

  author: Joi.string()
    .trim()
    .min(2)
    .max(100)
    .required(),

  description: Joi.string()
    .trim()
    .max(2000)
    .allow("")
    .optional(),

  category: Joi.string()
    .trim()
    .max(100)
    .optional(),

  isbn: Joi.string()
    .trim()
    .optional(),

  totalCopies: Joi.number()
    .integer()
    .min(1)
    .required(),

  availableCopies: Joi.number()
    .integer()
    .min(0)
    .optional(),
});

const updateBookValidation = Joi.object({
  title: Joi.string()
    .trim()
    .min(2)
    .max(200),

  author: Joi.string()
    .trim()
    .min(2)
    .max(100),

  description: Joi.string()
    .trim()
    .max(2000)
    .allow(""),

  category: Joi.string()
    .trim()
    .max(100),

  isbn: Joi.string()
    .trim(),

  totalCopies: Joi.number()
    .integer()
    .min(1),

  availableCopies: Joi.number()
    .integer()
    .min(0),
}).min(1);


export { createBookValidation, updateBookValidation };