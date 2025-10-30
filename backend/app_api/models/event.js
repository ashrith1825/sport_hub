const mongoose = require('mongoose');

// Review subdocument
const reviewSchema = new mongoose.Schema({
  author: { type: String, required: [true, 'Author is required'], trim: true },
  rating: { type: Number, required: true, min: 0, max: 5 },
  reviewText: { type: String, required: [true, 'Review text is required'], trim: true },
  createdOn: { type: Date, default: Date.now }
});

// Opening times subdocument
const openingTimeSchema = new mongoose.Schema({
  days: { type: String, required: true },
  opening: { type: String },
  closing: { type: String },
  closed: { type: Boolean, default: false }
}, { _id: false });

// Event schema
const eventSchema = new mongoose.Schema({
  eventName: { type: String, required: true, trim: true },
  eventAddress: { type: String, required: true, trim: true },
  hosters: { type: [String], default: [] },
  facilities: { type: [String], default: [] },
  rating: { type: Number, default: 0, min: 0, max: 5 },
  coords: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number], // [lng, lat]
      required: true,
      validate: {
        validator: (val) => Array.isArray(val) && val.length === 2,
        message: 'Coordinates must be [lng, lat]'
      }
    }
  },
  openingTimes: { type: [openingTimeSchema], default: [] },
  reviews: { type: [reviewSchema], default: [] }
}, { timestamps: true });

eventSchema.index({ coords: '2dsphere' });

module.exports = mongoose.model('Event', eventSchema);
    