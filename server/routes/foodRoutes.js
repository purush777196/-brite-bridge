const express = require('express');
const {
  createFoodListing,
  getMyFoodListings,
  getFoodListingById,
  updateFoodListing,
  cancelFoodListing,
} = require('../controllers/foodController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const validateFood = require('../middleware/validateFood');

const router = express.Router();

router.post('/', protect, authorizeRoles('donor', 'admin'), validateFood, createFoodListing);
router.get('/mine', protect, authorizeRoles('donor', 'admin'), getMyFoodListings);
router.get('/:id', protect, getFoodListingById);
router.put('/:id', protect, authorizeRoles('donor', 'admin'), updateFoodListing);
router.delete('/:id', protect, authorizeRoles('donor', 'admin'), cancelFoodListing);

module.exports = router;
