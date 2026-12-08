const mongoose = require('mongoose');
const FoodListing = require('../models/FoodListing');

const EDITABLE_FIELDS = [
  'title',
  'description',
  'foodType',
  'quantityServings',
  'weightKg',
  'pickupAddress',
  'city',
  'coordinates',
  'expiresAt',
  'imageUrl',
];

/**
 * Helper to fetch a listing and verify donor ownership + editable status.
 * Sends the appropriate HTTP error response if any check fails, otherwise returns the listing.
 */
const findOwnedListingOrRespond = async (id, userId, res) => {
  if (!mongoose.isValidObjectId(id)) {
    res.status(404).json({ message: 'Food listing not found' });
    return null;
  }

  const listing = await FoodListing.findById(id);
  if (!listing) {
    res.status(404).json({ message: 'Food listing not found' });
    return null;
  }

  if (listing.donor.toString() !== userId.toString()) {
    res.status(403).json({
      message: 'Forbidden: only the owning donor can modify this listing',
    });
    return null;
  }

  return listing;
};

/**
 * @desc    Create a new surplus food listing
 * @route   POST /api/food
 * @access  Private (donor, admin)
 */
const createFoodListing = async (req, res) => {
  try {
    const {
      title,
      description,
      foodType,
      quantityServings,
      weightKg,
      pickupAddress,
      city,
      coordinates,
      expiresAt,
      imageUrl,
    } = req.body;

    const listing = await FoodListing.create({
      donor: req.user._id,
      title,
      description,
      foodType,
      quantityServings: Number(quantityServings),
      weightKg: weightKg !== undefined ? Number(weightKg) : 0,
      pickupAddress,
      city,
      coordinates,
      expiresAt,
      imageUrl,
    });

    return res.status(201).json({ listing });
  } catch (error) {
    console.error('[Food] Create error:', error.message);
    return res.status(500).json({ message: 'Server error creating food listing' });
  }
};

/**
 * @desc    Get all food listings created by the authenticated donor
 * @route   GET /api/food/mine
 * @access  Private (donor, admin)
 */
const getMyFoodListings = async (req, res) => {
  try {
    const filter = { donor: req.user._id };
    if (req.query.status) {
      filter.status = req.query.status;
    }

    const listings = await FoodListing.find(filter).sort({ createdAt: -1 });
    return res.status(200).json({ listings });
  } catch (error) {
    console.error('[Food] Get mine error:', error.message);
    return res.status(500).json({ message: 'Server error fetching your food listings' });
  }
};

/**
 * @desc    Get a single food listing by ID with donor details
 * @route   GET /api/food/:id
 * @access  Private
 */
const getFoodListingById = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: 'Food listing not found' });
    }

    const listing = await FoodListing.findById(req.params.id).populate(
      'donor',
      'name organizationName phone'
    );

    if (!listing) {
      return res.status(404).json({ message: 'Food listing not found' });
    }

    return res.status(200).json({ listing });
  } catch (error) {
    console.error('[Food] Get by ID error:', error.message);
    return res.status(500).json({ message: 'Server error fetching food listing' });
  }
};

/**
 * @desc    Update an available food listing owned by the authenticated donor
 * @route   PUT /api/food/:id
 * @access  Private (donor, admin)
 */
const updateFoodListing = async (req, res) => {
  try {
    const listing = await findOwnedListingOrRespond(req.params.id, req.user._id, res);
    if (!listing) return;

    if (listing.status !== 'available') {
      return res.status(400).json({
        message: `Cannot update listing because it is already ${listing.status}`,
      });
    }

    if (req.body.expiresAt !== undefined) {
      const expiryDate = new Date(req.body.expiresAt);
      if (Number.isNaN(expiryDate.getTime()) || expiryDate.getTime() <= Date.now()) {
        return res.status(400).json({
          message: 'expiresAt must be a valid future date',
        });
      }
    }

    for (const field of EDITABLE_FIELDS) {
      if (req.body[field] !== undefined) {
        listing[field] = req.body[field];
      }
    }

    const updatedListing = await listing.save();
    return res.status(200).json({ listing: updatedListing });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    console.error('[Food] Update error:', error.message);
    return res.status(500).json({ message: 'Server error updating food listing' });
  }
};

/**
 * @desc    Cancel an available food listing owned by the authenticated donor
 * @route   DELETE /api/food/:id
 * @access  Private (donor, admin)
 */
const cancelFoodListing = async (req, res) => {
  try {
    const listing = await findOwnedListingOrRespond(req.params.id, req.user._id, res);
    if (!listing) return;

    if (listing.status !== 'available') {
      return res.status(400).json({
        message: `Cannot cancel listing because it is currently ${listing.status}`,
      });
    }

    listing.status = 'cancelled';
    const updatedListing = await listing.save();

    return res.status(200).json({ listing: updatedListing });
  } catch (error) {
    console.error('[Food] Cancel error:', error.message);
    return res.status(500).json({ message: 'Server error cancelling food listing' });
  }
};

module.exports = {
  createFoodListing,
  getMyFoodListings,
  getFoodListingById,
  updateFoodListing,
  cancelFoodListing,
};
