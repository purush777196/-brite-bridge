const ALLOWED_FOOD_TYPES = ['veg', 'non-veg', 'vegan'];

/**
 * Validate incoming request body for creating a surplus food listing.
 */
const validateFood = (req, res, next) => {
  const { title, foodType, quantityServings, pickupAddress, city, expiresAt } = req.body;
  const errors = [];

  if (!title || typeof title !== 'string' || !title.trim()) {
    errors.push('Title is required');
  } else if (title.trim().length > 120) {
    errors.push('Title cannot exceed 120 characters');
  }

  if (!foodType || !ALLOWED_FOOD_TYPES.includes(foodType)) {
    errors.push('foodType must be one of: veg, non-veg, vegan');
  }

  const parsedServings = Number(quantityServings);
  if (
    quantityServings === undefined ||
    quantityServings === null ||
    quantityServings === '' ||
    !Number.isFinite(parsedServings) ||
    parsedServings < 1
  ) {
    errors.push('quantityServings must be a number of at least 1');
  }

  if (!pickupAddress || typeof pickupAddress !== 'string' || !pickupAddress.trim()) {
    errors.push('pickupAddress is required');
  }

  if (!city || typeof city !== 'string' || !city.trim()) {
    errors.push('city is required');
  }

  if (!expiresAt) {
    errors.push('expiresAt is required');
  } else {
    const expiryDate = new Date(expiresAt);
    if (Number.isNaN(expiryDate.getTime())) {
      errors.push('expiresAt must be a valid date');
    } else if (expiryDate.getTime() <= Date.now()) {
      errors.push('expiresAt must be a future date');
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      message: 'Food listing validation failed',
      errors,
    });
  }

  next();
};

module.exports = validateFood;
