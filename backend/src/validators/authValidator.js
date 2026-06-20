import Joi from "joi";

const registerValidation = Joi.object({
  name: Joi.string()
    .min(3)
    .max(50)
    .trim()
    .required()
    .messages({
      "string.empty": "Name is required",
      "string.min": "Name must be at least 3 characters",
      "string.max": "Name cannot exceed 50 characters",
    }),

  email: Joi.string()
    .email()
    .lowercase()
    .required()
    .messages({
      "string.email": "Invalid email format",
      "string.empty": "Email is required",
    }),

  password: Joi.string()
    .min(8)
    .max(20)
    .required()
    .messages({
      "string.min": "Password must be at least 8 characters",
      "string.max": "Password cannot exceed 20 characters",
      "string.empty": "Password is required",
    }),

  mobile: Joi.string()
    .pattern(/^[6-9]\d{9}$/)
    .optional()
    .messages({
      "string.pattern.base": "Invalid mobile number",
    }),
});



const loginValidation = Joi.object({
  email: Joi.string().email().required(),

  password: Joi.string().required(),
});



const changePasswordValidation = Joi.object({
  currentPassword: Joi.string()
    .required()
    .messages({
      "any.required": "Current password is required",
      "string.empty": "Current password is required",
    }),

  newPassword: Joi.string()
    .min(8)
    .required()
    .messages({
      "any.required": "New password is required",
      "string.empty": "New password is required",
      "string.min": "Password must be at least 8 characters",
    }),

  confirmPassword: Joi.string()
    .valid(Joi.ref("newPassword"))
    .required()
    .messages({
      "any.only": "Passwords do not match",
      "any.required": "Confirm password is required",
      "string.empty": "Confirm password is required",
    }),
});


const updateProfileValidation = Joi.object({
  name: Joi.string()
    .trim()
    .min(3)
    .max(50)
    .optional(),

  mobile: Joi.string()
    .pattern(/^[6-9]\d{9}$/)
    .optional()
    .messages({
      "string.pattern.base": "Invalid mobile number",
    }),
});

export { registerValidation, loginValidation, updateProfileValidation, changePasswordValidation };