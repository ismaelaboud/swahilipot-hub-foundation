const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 100 },
  description: { type: String, required: true, trim: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  location: {
    name: { type: String, required: true },
    address: String,
    coordinates: {
      lat: Number,
      lng: Number
    }
  },
  capacity: { type: Number, required: true, min: 1 },
  image: {
    url: String,
    publicId: String,
    width: Number,
    height: Number,
    format: String
  },
  status: {
    type: String,
    enum: ['draft', 'published', 'cancelled', 'completed'],
    default: 'draft'
  },
  categories: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Category' }],
  tags: [String],
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  isActive: { type: Boolean, default: true }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

eventSchema.index({ startDate: 1 });
eventSchema.index({ status: 1 });
eventSchema.index({ title: 'text', description: 'text', tags: 'text' });

eventSchema.pre('save', function (next) {
  this.title = this.title.trim();
  this.description = this.description.trim();
  next();
});

module.exports = mongoose.model('Event', eventSchema);
