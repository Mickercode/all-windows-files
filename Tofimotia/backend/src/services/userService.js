const bcrypt = require('bcryptjs');
const { prisma } = require('../config/database');

const getProfile = async (userId) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true, email: true, firstName: true, lastName: true,
      phone: true, role: true, profileData: true, createdAt: true, updatedAt: true,
    },
  });
  if (!user) throw Object.assign(new Error('User not found'), { name: 'ValidationError' });
  return user;
};

const updateProfile = async (userId, data) => {
  const user = await prisma.user.update({
    where: { id: userId },
    data: {
      firstName: data.firstName,
      lastName: data.lastName,
      phone: data.phone,
      profileData: data.profileData,
    },
    select: {
      id: true, email: true, firstName: true, lastName: true,
      phone: true, role: true, profileData: true, createdAt: true, updatedAt: true,
    },
  });
  return user;
};

const getPreferences = async (userId) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { profileData: true },
  });
  return user?.profileData?.preferences || {};
};

const updatePreferences = async (userId, preferences) => {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  const profileData = { ...(user.profileData || {}), preferences };
  await prisma.user.update({ where: { id: userId }, data: { profileData } });
  return preferences;
};

const getAllUsers = async () => {
  return prisma.user.findMany({
    select: {
      id: true, email: true, firstName: true, lastName: true,
      phone: true, role: true, createdAt: true,
    },
  });
};

module.exports = { getProfile, updateProfile, getPreferences, updatePreferences, getAllUsers };
