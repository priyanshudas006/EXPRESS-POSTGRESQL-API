import Joi from "joi";

const userSchema = Joi.object({
  name: Joi.string().trim().min(3).required(),
  email: Joi.string().trim().email().required(),
}).required();

const userIdSchema = Joi.object({
  id: Joi.number().integer().positive().required(),
}).required();

export const validateUser = (req, res, next) => {
  const { error, value } = userSchema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true,
  });

  if (error) {
    return res.status(400).json({
      success: false,
      message: "Validation error",
      errors: error.details.map((detail) => detail.message),
    });
  }

  req.body = value;
  next();
};

export const validateUserId = (req, res, next) => {
  const { error, value } = userIdSchema.validate(req.params, {
    abortEarly: false,
    stripUnknown: true,
  });

  if (error) {
    return res.status(400).json({
      success: false,
      message: "Invalid user id",
      errors: error.details.map((detail) => detail.message),
    });
  }

  req.params = value;
  next();
};

