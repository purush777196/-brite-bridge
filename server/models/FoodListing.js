const mongoose = require('mongoose');

const FOOD_TYPES = ['veg', 'non-veg', 'vegan'];
const FOOD_STATUSES = ['available', 'claimed', 'picked_up', 'expired', 'cancelled'];

const foodListingSchema = new mongoose.Schema(
  {
    donor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [120, 'Title cannot exceed 120 characters'],
    },
    description: {
      type: String,
      default: '',
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters'],
    },
    foodType: {
      type: String,
      enum: FOOD_TYPES,
      required: [true, 'Food type is required'],
    },
    quantityServings: {
      type: Number,
      required: [true, 'Quantity in servings is required'],
      min: [1, 'Quantity must be at least 1 serving'],
    },
    weightKg: {
      type: Number,
      default: 0,
      min: [0, 'Weight cannot be negative'],
    },
    pickupAddress: {
      type: String,
      required: [true, 'Pickup address is required'],
      trim: true,
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true,
      lowercase: true,
    },
    coordinates: {
      lat: { type: Number, default: null },
      lng: { type: Number, default: null },
    },
    expiresAt: {
      type: Date,
      required: [true, 'Expiration date/time is required'],
    },
    imageUrl: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: FOOD_STATUSES,
      default: 'available',
    },
  },
  {
    timestamps: true,
  }
);

foodListingSchema.index({ status: 1, expiresAt: 1 });
foodListingSchema.index({ donor: 1, createdAt: -1 });

module.exports = mongoose.model('FoodListing', foodListingSchema);
