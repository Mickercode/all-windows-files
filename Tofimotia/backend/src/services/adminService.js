const { prisma } = require('../config/database');

// Analytics (Architecture §9, §14)
const getRevenueAnalytics = async () => {
  const payments = await prisma.payment.findMany({
    where: { status: 'COMPLETED' },
    select: { amount: true, createdAt: true },
  });
  const totalRevenue = payments.reduce((sum, p) => sum + parseFloat(p.amount), 0);
  const monthlyRevenue = {};
  payments.forEach((p) => {
    const month = p.createdAt.toISOString().slice(0, 7);
    monthlyRevenue[month] = (monthlyRevenue[month] || 0) + parseFloat(p.amount);
  });
  return { totalRevenue, monthlyRevenue, totalTransactions: payments.length };
};

const getBookingAnalytics = async () => {
  const [total, confirmed, pending, cancelled] = await Promise.all([
    prisma.booking.count(),
    prisma.booking.count({ where: { status: 'CONFIRMED' } }),
    prisma.booking.count({ where: { status: 'PENDING' } }),
    prisma.booking.count({ where: { status: 'CANCELLED' } }),
  ]);
  return { total, confirmed, pending, cancelled };
};

const getUserGrowth = async () => {
  const users = await prisma.user.groupBy({
    by: ['role'],
    _count: true,
  });
  const total = await prisma.user.count();
  return { total, byRole: users };
};

// User management (Architecture §9)
const listUsers = async ({ role, page = 1, limit = 20 }) => {
  const where = role ? { role } : {};
  const [users, total] = await Promise.all([
    prisma.user.findMany({
      where,
      select: {
        id: true, email: true, firstName: true, lastName: true,
        role: true, createdAt: true,
      },
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: 'desc' },
    }),
    prisma.user.count({ where }),
  ]);
  return { users, total, page, limit };
};

const getUserDetails = async (userId) => {
  return prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true, email: true, firstName: true, lastName: true,
      phone: true, role: true, profileData: true, createdAt: true,
      bookings: { take: 10, orderBy: { createdAt: 'desc' } },
      reviews: { take: 10, orderBy: { createdAt: 'desc' } },
      vendorInfo: true,
    },
  });
};

const updateUserRole = async (userId, role) => {
  return prisma.user.update({
    where: { id: userId },
    data: { role },
    select: { id: true, email: true, role: true },
  });
};

// Vendor management
const getVendorApplications = async () => {
  return prisma.vendorInfo.findMany({
    where: { verification: 'PENDING' },
    include: { vendor: { select: { id: true, firstName: true, lastName: true, email: true } } },
  });
};

const verifyVendor = async (vendorInfoId, status) => {
  return prisma.vendorInfo.update({
    where: { id: vendorInfoId },
    data: { verification: status },
  });
};

// Venue management
const getVenueApprovals = async () => {
  return prisma.venue.findMany({
    where: { isActive: false },
    include: { vendor: { select: { firstName: true, lastName: true, email: true } } },
  });
};

const toggleVenueActive = async (venueId, isActive) => {
  return prisma.venue.update({ where: { id: venueId }, data: { isActive } });
};

// Support tickets
const getSupportTickets = async ({ status, priority }) => {
  const where = {};
  if (status) where.status = status;
  if (priority) where.priority = priority;
  return prisma.supportTicket.findMany({
    where,
    include: { user: { select: { firstName: true, lastName: true, email: true } } },
    orderBy: { createdAt: 'desc' },
  });
};

const updateTicketStatus = async (ticketId, status) => {
  return prisma.supportTicket.update({ where: { id: ticketId }, data: { status } });
};

// System settings
const getSystemSettings = async () => {
  return prisma.systemSetting.findMany();
};

const updateSystemSetting = async (key, value, adminId) => {
  return prisma.systemSetting.upsert({
    where: { key },
    update: { value, updatedBy: adminId },
    create: { key, value, updatedBy: adminId },
  });
};

// Log admin actions
const logAction = async (adminId, actionType, targetType, targetId, actionData) => {
  return prisma.adminAction.create({
    data: { adminId, actionType, targetType, targetId, actionData },
  });
};

module.exports = {
  getRevenueAnalytics, getBookingAnalytics, getUserGrowth,
  listUsers, getUserDetails, updateUserRole,
  getVendorApplications, verifyVendor,
  getVenueApprovals, toggleVenueActive,
  getSupportTickets, updateTicketStatus,
  getSystemSettings, updateSystemSetting, logAction,
};
