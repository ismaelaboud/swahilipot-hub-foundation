const Joi = require('joi');

const createEventSchema = Joi.object({
  title: Joi.string().max(100).required(),
  description: Joi.string().required(),
  startDate: Joi.date().required(),
  endDate: Joi.date().required(),
  location: Joi.object({
    name: Joi.string().required(),
    address: Joi.string().optional(),
    coordinates: Joi.object({
      lat: Joi.number(),
      lng: Joi.number()
    }).optional()
  }).required(),
  capacity: Joi.number().min(1).required(),
  status: Joi.string().valid('draft', 'published', 'cancelled', 'completed'),
  tags: Joi.array().items(Joi.string()),
  categories: Joi.array().items(Joi.string())
});

module.exports = { createEventSchema };
