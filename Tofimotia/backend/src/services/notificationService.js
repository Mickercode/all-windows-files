// Notification service — logs notifications for now
// Can be extended with nodemailer, Twilio, etc.
const { prisma } = require('../config/database');

const notify = async (userId, type, message, metadata = {}) => {
  // Store notification in user's profileData
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) return;

  const profileData = user.profileData || {};
  const notifications = profileData.notifications || [];
  notifications.unshift({
    id: Date.now(),
    type,
    message,
    metadata,
    read: false,
    createdAt: new Date().toISOString(),
  });

  // Keep last 50 notifications
  profileData.notifications = notifications.slice(0, 50);
  await prisma.user.update({ where: { id: userId }, data: { profileData } });
  console.log(`[NOTIFICATION] User ${userId}: ${type} — ${message}`);
};

const bookingCreated = async (booking, venue) => {
  // Notify customer
  await notify(booking.customerId, 'booking_created',
    `Your booking for "${venue.name}" on ${new Date(booking.startDatetime).toLocaleDateString()} is pending confirmation.`,
    { bookingId: booking.id, venueId: venue.id }
  );
  // Notify vendor
  await notify(venue.vendorId, 'new_booking_request',
    `New booking request for "${venue.name}" from a customer.`,
    { bookingId: booking.id, venueId: venue.id }
  );
};

const bookingStatusChanged = async (booking, venue, status) => {
  const messages = {
    CONFIRMED: `Your booking for "${venue.name}" has been confirmed!`,
    CANCELLED: `Your booking for "${venue.name}" has been cancelled.`,
  };
  await notify(booking.customerId, 'booking_status',
    messages[status] || `Booking status updated to ${status}.`,
    { bookingId: booking.id, status }
  );
};

const paymentCompleted = async (payment, booking, venue) => {
  await notify(booking.customerId, 'payment_success',
    `Payment of \u20A6${parseFloat(payment.amount).toLocaleString()} for "${venue.name}" was successful.`,
    { paymentId: payment.id, reference: payment.reference }
  );
  await notify(venue.vendorId, 'payment_received',
    `Payment received for "${venue.name}" — \u20A6${parseFloat(payment.amount).toLocaleString()}.`,
    { paymentId: payment.id }
  );
};

const paymentFailed = async (payment, booking, venue) => {
  await notify(booking.customerId, 'payment_failed',
    `Payment for "${venue.name}" failed. Please try again.`,
    { paymentId: payment.id }
  );
};

const refundProcessed = async (payment, booking, venue) => {
  await notify(booking.customerId, 'refund_processed',
    `Refund of \u20A6${parseFloat(payment.amount).toLocaleString()} for "${venue.name}" has been processed.`,
    { paymentId: payment.id }
  );
};

const reviewReceived = async (review, venue) => {
  await notify(venue.vendorId, 'new_review',
    `New ${review.rating}-star review for "${venue.name}".`,
    { reviewId: review.id, rating: review.rating }
  );
};

module.exports = {
  notify, bookingCreated, bookingStatusChanged,
  paymentCompleted, paymentFailed, refundProcessed, reviewReceived,
};
