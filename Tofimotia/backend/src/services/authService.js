const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { prisma } = require('../config/database');

const register = async ({ email, password, firstName, lastName, phone, role }) => {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    throw Object.assign(new Error('Email already registered'), { name: 'ValidationError' });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { email, passwordHash, firstName, lastName, phone, role },
  });

  const token = generateToken(user);
  return { token, user: sanitizeUser(user) };
};

const login = async ({ email, password }) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw Object.assign(new Error('Invalid credentials'), { name: 'ValidationError' });
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    throw Object.assign(new Error('Invalid credentials'), { name: 'ValidationError' });
  }

  const token = generateToken(user);
  return { token, user: sanitizeUser(user) };
};

const refreshToken = async (userId) => {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) {
    throw Object.assign(new Error('User not found'), { name: 'ValidationError' });
  }

  const token = generateToken(user);
  return { token, user: sanitizeUser(user) };
};

const generateToken = (user) => {
  return jwt.sign(
    { userId: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: parseInt(process.env.JWT_EXPIRATION) || 86400000 }
  );
};

const sanitizeUser = (user) => {
  const { passwordHash, ...safe } = user;
  return safe;
};

module.exports = { register, login, refreshToken };
