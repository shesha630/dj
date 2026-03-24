const Joi = require('joi');

const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body, { abortEarly: false });
  if (error) {
    return res.status(400).json({
      message: 'Validation failed',
      errors: error.details.map((d) => d.message)
    });
  }
  next();
};

const schemas = {
  register: Joi.object({
    name: Joi.string().min(2).max(100).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).max(32).required(),
    role: Joi.string().valid('customer', 'dj', 'admin').default('customer')
  }),
  login: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
  }),
  booking: Joi.object({
    djId: Joi.number().integer().required(),
    eventType: Joi.string().valid('wedding', 'party', 'corporate').required(),
    eventDate: Joi.date().required(),
    startTime: Joi.string().pattern(/^([01]\d|2[0-3]):([0-5]\d)$/).required(),
    endTime: Joi.string().pattern(/^([01]\d|2[0-3]):([0-5]\d)$/).required(),
    venue: Joi.string().min(3).max(200).required(),
    notes: Joi.string().allow('').max(500)
  }),
  payment: Joi.object({
    bookingId: Joi.number().integer().required(),
    amount: Joi.number().positive().required(),
    paymentType: Joi.string().valid('advance', 'full').required(),
    simulateFailure: Joi.boolean().default(false)
  }),
  review: Joi.object({
    bookingId: Joi.number().integer().required(),
    djId: Joi.number().integer().required(),
    rating: Joi.number().min(1).max(5).required(),
    comment: Joi.string().min(2).max(500).required()
  })
};

module.exports = { validate, schemas };
