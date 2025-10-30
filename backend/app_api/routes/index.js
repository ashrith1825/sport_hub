const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/events');

// Event CRUD
router.get('/events', ctrl.list);
router.post('/events', ctrl.create);
router.get('/events/:eventid', ctrl.readOne);
router.put('/events/:eventid', ctrl.updateOne);
router.delete('/events/:eventid', ctrl.deleteOne);

// Reviews nested under events
router.post('/events/:eventid/reviews', ctrl.reviewsCreate);
router.get('/events/:eventid/reviews/:reviewid', ctrl.reviewsReadOne);
router.put('/events/:eventid/reviews/:reviewid', ctrl.reviewsUpdateOne);
router.delete('/events/:eventid/reviews/:reviewid', ctrl.reviewsDeleteOne);

module.exports = router;
    