const { prisma } = require('../config/database');

// Vendor profile & info (Architecture §10)
const getVendorInfo = async (vendorId) => {
  return prisma.vendorInfo.findUnique({ where: { vendorId } });
};

const createOrUpdateVendorInfo = async (vendorId, data) => {
  return prisma.vendorInfo.upsert({
    where: { vendorId },
    update: data,
    create: { vendorId, ...data },
  });
};

// Revenue analytics (Architecture §15)
const getVendorRevenue = async (vendorId) => {
  const payments = await prisma.payment.findMany({
    where: { status: 'COMPLETED', booking: { venue: { vendorId } } },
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

// Performance analytics
const getVendorPerformance = async (vendorId) => {
  const venues = await prisma.venue.findMany({ where: { vendorId } });
  const venueIds = venues.map((v) => v.id);

  const [totalBookings, confirmedBookings, reviews] = await Promise.all([
    prisma.booking.count({ where: { venueId: { in: venueIds } } }),
    prisma.booking.count({ where: { venueId: { in: venueIds }, status: 'CONFIRMED' } }),
    prisma.review.findMany({
      where: { venueId: { in: venueIds } },
      select: { rating: true },
    }),
  ]);

  const avgRating = reviews.length > 0
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : 0;

  return {
    totalVenues: venues.length,
    totalBookings,
    confirmedBookings,
    avgRating: Math.round(avgRating * 10) / 10,
    totalReviews: reviews.length,
  };
};

// Customer insights
const getCustomerInsights = async (vendorId) => {
  const bookings = await prisma.booking.findMany({
    where: { venue: { vendorId } },
    include: { customer: { select: { id: true, firstName: true, lastName: true } } },
  });

  const customerMap = {};
  bookings.forEach((b) => {
    const cid = b.customer.id;
    if (!customerMap[cid]) {
      customerMap[cid] = { ...b.customer, bookingCount: 0 };
    }
    customerMap[cid].bookingCount++;
  });

  return Object.values(customerMap).sort((a, b) => b.bookingCount - a.bookingCount);
};

// Booking calendar
const getBookingCalendar = async (vendorId, startDate, endDate) => {
  return prisma.booking.findMany({
    where: {
      venue: { vendorId },
      startDatetime: { gte: new Date(startDate) },
      endDatetime: { lte: new Date(endDate) },
    },
    include: {
      venue: { select: { name: true } },
      customer: { select: { firstName: true, lastName: true } },
    },
    orderBy: { startDatetime: 'asc' },
  });
};

module.exports = {
  getVendorInfo, createOrUpdateVendorInfo,
  getVendorRevenue, getVendorPerformance,
  getCustomerInsights, getBookingCalendar,
};
