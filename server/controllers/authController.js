const jwt = require('jsonwebtoken');
const User = require('../models/User');

const PUBLIC_REGISTER_ROLES = ['donor', 'ngo', 'volunteer'];

/**
 * Sign a JWT token for the given user id.
 * @param {string} id
 * @returns {string}
 */
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '7d',
  });
};

/**
 * Strip sensitive fields before sending a user object in API responses.
 */
const sanitizeUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  organizationName: user.organizationName,
  phone: user.phone,
  address: user.address,
  isVerified: user.isVerified,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
});

/**
 * @desc    Register a new user (donor, ngo, or volunteer)
 * @route   POST /api/auth/register
 * @access  Public
 */
const register = async (req, res) => {
  try {
    const { name, email, password, role = 'donor', organizationName, phone, address } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    const normalizedRole = String(role).toLowerCase();
    if (!PUBLIC_REGISTER_ROLES.includes(normalizedRole)) {
      return res.status(400).json({
        message: 'Invalid role. Allowed registration roles: donor, ngo, volunteer',
      });
    }

    const normalizedEmail = String(email).toLowerCase().trim();
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({ message: 'An account with this email already exists' });
    }

    const user = await User.create({
      name: String(name).trim(),
      email: normalizedEmail,
      password,
      role: normalizedRole,
      organizationName: organizationName ? String(organizationName).trim() : '',
      phone: phone ? String(phone).trim() : '',
      address: address ? String(address).trim() : '',
      isVerified: normalizedRole !== 'ngo',
    });

    const token = generateToken(user._id);
    return res.status(201).json({
      token,
      user: sanitizeUser(user),
    });
  } catch (error) {
    console.error('[Auth] Register error:', error.message);
    return res.status(500).json({ message: 'Server error during registration' });
  }
};

/**
 * @desc    Authenticate user and return JWT
 * @route   POST /api/auth/login
 * @access  Public
 */
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const normalizedEmail = String(email).toLowerCase().trim();
    const user = await User.findOne({ email: normalizedEmail }).select('+password');

    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = generateToken(user._id);
    return res.status(200).json({
      token,
      user: sanitizeUser(user),
    });
  } catch (error) {
    console.error('[Auth] Login error:', error.message);
    return res.status(500).json({ message: 'Server error during login' });
  }
};

/**
 * @desc    Get currently authenticated user profile
 * @route   GET /api/auth/me
 * @access  Private
 */
const getMe = async (req, res) => {
  return res.status(200).json({
    user: sanitizeUser(req.user),
  });
};

module.exports = {
  register,
  login,
  getMe,
};
