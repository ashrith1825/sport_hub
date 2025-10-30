const mongoose = require('mongoose');
const Event = require('../models/event');

// Helpers
const buildGeoJSON = (lat, lng) => {
  const la = parseFloat(lat);
  const lo = parseFloat(lng);
  if (isNaN(la) || isNaN(lo)) return null;
  return { type: 'Point', coordinates: [lo, la] };
};

const sendError = (res, status, message, error = null) => {
  if (error) console.error(message, error);
  return res.status(status).json({ message, error: error ? String(error) : undefined });
};

const updateAverageRating = (event) => {
  if (!event) return;
  const reviews = event.reviews || [];
  if (reviews.length > 0) {
    event.rating = reviews.reduce((sum, r) => sum + (r.rating || 0), 0) / reviews.length;
  } else {
    event.rating = 0;
  }
};

// Event CRUD
exports.list = async (_req, res) => {
  try {
    const docs = await Event.find({}).sort({ createdAt: -1 });
    return res.status(200).json(docs);
  } catch (err) {
    return sendError(res, 500, 'Error fetching events', err);
  }
};

exports.create = async (req, res) => {
  try {
    const coords = buildGeoJSON(req.body.lat, req.body.lng);
    if (!coords) return sendError(res, 400, 'Invalid coordinates');

    const doc = await Event.create({
      eventName: req.body.eventName,
      eventAddress: req.body.eventAddress,
      hosters: req.body.hosters ? String(req.body.hosters).split(',').map(s => s.trim()).filter(Boolean) : [],
      facilities: req.body.facilities ? String(req.body.facilities).split(',').map(s => s.trim()).filter(Boolean) : [],
      rating: Number.isFinite(+req.body.rating) ? +req.body.rating : 0,
      coords,
      openingTimes: Array.isArray(req.body.openingTimes) ? req.body.openingTimes : []
    });

    return res.status(201).json(doc);
  } catch (err) {
    return sendError(res, 400, 'Error creating event', err);
  }
};

exports.readOne = async (req, res) => {
  try {
    const { eventid } = req.params;
    if (!mongoose.isValidObjectId(eventid)) return sendError(res, 400, 'Invalid event ID');
    const doc = await Event.findById(eventid);
    if (!doc) return sendError(res, 404, 'Event not found');
    return res.status(200).json(doc);
  } catch (err) {
    return sendError(res, 500, 'Error fetching event', err);
  }
};

exports.updateOne = async (req, res) => {
  try {
    const { eventid } = req.params;
    if (!mongoose.isValidObjectId(eventid)) return sendError(res, 400, 'Invalid event ID');

    const coords = buildGeoJSON(req.body.lat, req.body.lng);
    if (!coords) return sendError(res, 400, 'Invalid coordinates');

    const updated = await Event.findByIdAndUpdate(
      eventid,
      {
        eventName: req.body.eventName,
        eventAddress: req.body.eventAddress,
        hosters: req.body.hosters ? String(req.body.hosters).split(',').map(s => s.trim()).filter(Boolean) : [],
        facilities: req.body.facilities ? String(req.body.facilities).split(',').map(s => s.trim()).filter(Boolean) : [],
        rating: Number.isFinite(+req.body.rating) ? +req.body.rating : 0,
        coords,
        openingTimes: Array.isArray(req.body.openingTimes) ? req.body.openingTimes : []
      },
      { new: true, runValidators: true }
    );

    if (!updated) return sendError(res, 404, 'Event not found');
    return res.status(200).json(updated);
  } catch (err) {
    return sendError(res, 400, 'Error updating event', err);
  }
};

exports.deleteOne = async (req, res) => {
  try {
    const { eventid } = req.params;
    if (!mongoose.isValidObjectId(eventid)) return sendError(res, 400, 'Invalid event ID');
    const deleted = await Event.findByIdAndDelete(eventid);
    if (!deleted) return sendError(res, 404, 'Event not found');
    return res.status(204).json({ message: 'Event deleted' });
  } catch (err) {
    return sendError(res, 500, 'Error deleting event', err);
  }
};

// Review CRUD
exports.reviewsCreate = async (req, res) => {
  try {
    const { eventid } = req.params;
    if (!mongoose.isValidObjectId(eventid)) return sendError(res, 400, 'Invalid event ID');
    const event = await Event.findById(eventid);
    if (!event) return sendError(res, 404, 'Event not found');

    const review = {
      author: req.body.author,
      rating: parseInt(req.body.rating, 10),
      reviewText: req.body.reviewText
    };
    event.reviews.push(review);
    updateAverageRating(event);
    await event.save();
    return res.status(201).json(event.reviews[event.reviews.length - 1]);
  } catch (err) {
    return sendError(res, 400, 'Error creating review', err);
  }
};

exports.reviewsReadOne = async (req, res) => {
  try {
    const { eventid, reviewid } = req.params;
    if (!mongoose.isValidObjectId(eventid)) return sendError(res, 400, 'Invalid event ID');
    const event = await Event.findById(eventid);
    if (!event) return sendError(res, 404, 'Event not found');
    const review = event.reviews.id(reviewid);
    if (!review) return sendError(res, 404, 'Review not found');
    return res.status(200).json(review);
  } catch (err) {
    return sendError(res, 500, 'Error fetching review', err);
  }
};

exports.reviewsUpdateOne = async (req, res) => {
  try {
    const { eventid, reviewid } = req.params;
    if (!mongoose.isValidObjectId(eventid)) return sendError(res, 400, 'Invalid event ID');
    const event = await Event.findById(eventid);
    if (!event) return sendError(res, 404, 'Event not found');
    const review = event.reviews.id(reviewid);
    if (!review) return sendError(res, 404, 'Review not found');
    review.author = req.body.author ?? review.author;
    review.rating = (req.body.rating !== undefined) ? parseInt(req.body.rating, 10) : review.rating;
    review.reviewText = req.body.reviewText ?? review.reviewText;
    updateAverageRating(event);
    await event.save();
    return res.status(200).json(review);
  } catch (err) {
    return sendError(res, 400, 'Error updating review', err);
  }
};

exports.reviewsDeleteOne = async (req, res) => {
  try {
    const { eventid, reviewid } = req.params;
    if (!mongoose.isValidObjectId(eventid)) return sendError(res, 400, 'Invalid event ID');
    const event = await Event.findById(eventid);
    if (!event) return sendError(res, 404, 'Event not found');
    const review = event.reviews.id(reviewid);
    if (!review) return sendError(res, 404, 'Review not found');
    review.deleteOne();
    updateAverageRating(event);
    await event.save();
    return res.status(204).json({ message: 'Review deleted' });
  } catch (err) {
    return sendError(res, 500, 'Error deleting review', err);
  }
};
    