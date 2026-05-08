const { prisma } = require('../config/database');
const { Decimal } = require('@prisma/client/runtime/library');
const notifications = require('./notificationService');

const createBooking = async (customerId, { venueId, startDatetime, endDatetime, specialRequests }) => {
  const venue = await prisma.venue.findUnique({ where: { id: venueId } });
  if (!venue) throw Object.assign(new Error('Venue not found'), { name: 'ValidationError' });

  // Check availability
  const conflicts = await prisma.booking.findMany({
    where: {
      venueId,
      status: { in: ['CONFIRMED', 'PENDING'] },
      startDatetime: { lt: new Date(endDatetime) },
      endDatetime: { gt: new Date(startDatetime) },
    },
  });
  if (conflicts.length > 0) {
    throw Object.assign(new Error('Venue not available for the requested time'), { name: 'ValidationError' });
  }

  // Calculate total amount
  const start = new Date(startDatetime);
  const end = new Date(endDatetime);
  const hours = Math.ceil((end - start) / (1000 * 60 * 60));
  const totalAmount = parseFloat(venue.pricePerHour) * hours;

  const booking = await prisma.booking.create({
    data: {
      venueId,
      customerId,
      startDatetime: start,
      endDatetime: end,
      totalAmount,
      specialRequests,
    },
    include: {
      venue: { select: { name: true, location: true } },
    },
  });

  // Send notifications
  notifications.bookingCreated(booking, venue).catch(console.error);

  return booking;
};

const getUserBookings = async (userId) => {
  return prisma.booking.findMany({
    where: { customerId: userId },
    include: {
      venue: { select: { name: true, location: true, images: true } },
      payments: { select: { status: true, amount: true } },
    },
    orderBy: { createdAt: 'desc' },
  });
};

const getVenueBookings = async (venueId, vendorId) => {
  const venue = await prisma.venue.findUnique({ where: { id: venueId } });
  if (!venue) throw Object.assign(new Error('Venue not found'), { name: 'ValidationError' });
  if (venue.vendorId !== vendorId) {
    throw Object.assign(new Error('Not authorized'), { name: 'ValidationError' });
  }

  return prisma.booking.findMany({
    where: { venueId },
    include: {
      customer: { select: { firstName: true, lastName: true, email: true } },
    },
    orderBy: { startDatetime: 'desc' },
  });
};

const getBookingById = async (id) => {
  const booking = await prisma.booking.findUnique({
    where: { id },
    include: {
      venue: true,
      customer: { select: { id: true, firstName: true, lastName: true, email: true } },
      payments: true,
    },
  });
  if (!booking) throw Object.assign(new Error('Booking not found'), { name: 'ValidationError' });
  return booking;
};

const updateBookingStatus = async (id, status, vendorId) => {
  const booking = await prisma.booking.findUnique({
    where: { id },
    include: { venue: true },
  });
  if (!booking) throw Object.assign(new Error('Booking not found'), { name: 'ValidationError' });
  if (booking.venue.vendorId !== vendorId) {
    throw Object.assign(new Error('Not authorized'), { name: 'ValidationError' });
  }

  const updated = await prisma.booking.update({
    where: { id },
    data: { status },
  });

  notifications.bookingStatusChanged(booking, booking.venue, status).catch(console.error);

  return updated;
};

module.exports = { createBooking, getUserBookings, getVenueBookings, getBookingById, updateBookingStatus };
