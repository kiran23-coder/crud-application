const express = require('express');
const { check } = require('express-validator');
const {
  getClients,
  getClientById,
  createClient,
  updateClient,
  deleteClient,
} = require('../controllers/clientController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Apply auth protection middleware to all client routes
router.use(protect);

const clientValidationRules = [
  check('name', 'Client name is required').not().isEmpty(),
  check('email', 'Please include a valid email').isEmail(),
  check('phone', 'Phone number is required').not().isEmpty(),
];

// GET all and POST create routes
router
  .route('/')
  .get(getClients)
  .post(clientValidationRules, createClient);

// GET single, PUT update, and DELETE delete routes
router
  .route('/:id')
  .get(getClientById)
  .put(clientValidationRules, updateClient)
  .delete(deleteClient);

module.exports = router;
