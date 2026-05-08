const { prisma } = require('../config/database');
const notifications = require('./notificationService');

const createReview = async (userId, { bookingId, rating, comment }) => {
  const booking = await prisma.booking.findUnique({ where: { id: bookingId } });
  if (!booking) throw Object.assign(new Error('Booking not found'), { name: 'ValidationError' });
  if (booking.customerId !== userId) {
    throw Object.assign(new Error('Not authorized'), { name: 'ValidationError' });
  }
  if (booking.status !== 'CONFIRMED') {
    throw Object.assign(new Error('Can only review confirmed bookings'), { name: 'ValidationError' });
  }

  const existing = await prisma.review.findUnique({ where: { bookingId } });
  if (existing) {
    throw Object.assign(new Error('Review already exists for this booking'), { name: 'ValidationError' });
  }

  const review = await prisma.review.create({
    data: { bookingId, userId, venueId: booking.venueId, rating, comment },
    include: { user: { select: { firstName: true, lastName: true } } },
  });

  const venue = await prisma.venue.findUnique({ where: { id: booking.venueId } });
  notifications.reviewReceived(review, venue).catch(console.error);

  return review;
};

const getVenueReviews = async (venueId) => {
  return prisma.review.findMany({
    where: { venueId },
    include: { user: { select: { firstName: true, lastName: true } } },
    orderBy: { createdAt: 'desc' },
  });
};

const getUserReviews = async (userId) => {
  return prisma.review.findMany({
    where: { userId },
    include: { venue: { select: { name: true, location: true } } },
    orderBy: { createdAt: 'desc' },
  });
};

const deleteReview = async (id, userId) => {
  const review = await prisma.review.findUnique({ where: { id } });
  if (!review) throw Object.assign(new Error('Review not found'), { name: 'ValidationError' });
  if (review.userId !== userId) {
    throw Object.assign(new Error('Not authorized'), { name: 'ValidationError' });
  }
  return prisma.review.delete({ where: { id } });
};

module.exports = { createReview, getVenueReviews, getUserReviews, deleteReview };
