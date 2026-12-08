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
 * Format user fields returned in auth responses.
 */
const formatAuthUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  organizationName: user.organizationName,
  isVerified: user.isVerified,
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
    if (normalizedRole === 'admin') {
      return res.status(403).json({
        message: 'Self-registration as admin is not permitted',
      });
    }

    if (!PUBLIC_REGISTER_ROLES.includes(normalizedRole)) {
      return res.status(400).json({
        message: 'Invalid role. Allowed registration roles: donor, ngo, volunteer',
      });
    }

    const normalizedEmail = String(email).toLowerCase().trim();
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(400).json({ message: 'An account with this email already exists' });
    }

    const user = await User.create({
      name: String(name).trim(),
      email: normalizedEmail,
      password,
      role: normalizedRole,
      organizationName: organizationName ? String(organizationName).trim() : '',
      phone: phone ? String(phone).trim() : '',
      address: address ? String(address).trim() : '',
    });

    const token = generateToken(user._id);
    return res.status(201).json({
      user: formatAuthUser(user),
      token,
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
      user: formatAuthUser(user),
      token,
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
    user: req.user,
  });
};

module.exports = {
  register,
  login,
  getMe,
};
