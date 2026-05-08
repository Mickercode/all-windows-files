const { prisma } = require('../config/database');
const crypto = require('crypto');
const notifications = require('./notificationService');

const initiatePayment = async (userId, { bookingId, paymentMethod }) => {
  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    include: { venue: true },
  });
  if (!booking) throw Object.assign(new Error('Booking not found'), { name: 'ValidationError' });
  if (booking.customerId !== userId) {
    throw Object.assign(new Error('Not authorized'), { name: 'ValidationError' });
  }

  const reference = `TFM-${Date.now()}-${crypto.randomBytes(4).toString('hex')}`;
  const transactionId = `TXN-${crypto.randomBytes(8).toString('hex')}`;

  // Mock payment processing (80% success rate)
  const success = Math.random() < 0.8;
  const status = success ? 'COMPLETED' : 'FAILED';

  const payment = await prisma.payment.create({
    data: {
      bookingId,
      amount: booking.totalAmount,
      paymentMethod: paymentMethod || 'MOCK_PAYMENT',
      reference,
      transactionId,
      status,
      gatewayResponse: JSON.stringify({ mock: true, success }),
      failureReason: success ? null : 'Mock payment declined',
    },
  });

  // If payment succeeded, confirm booking
  if (success) {
    await prisma.booking.update({
      where: { id: bookingId },
      data: { status: 'CONFIRMED' },
    });
    notifications.paymentCompleted(payment, booking, booking.venue).catch(console.error);
  } else {
    notifications.paymentFailed(payment, booking, booking.venue).catch(console.error);
  }

  return formatPaymentResponse(payment, success ? 'Payment successful' : 'Payment failed');
};

const verifyPayment = async (reference) => {
  const payment = await prisma.payment.findUnique({ where: { reference } });
  if (!payment) throw Object.assign(new Error('Payment not found'), { name: 'ValidationError' });
  return formatPaymentResponse(payment, `Payment status: ${payment.status}`);
};

const processRefund = async (paymentId, reason) => {
  const payment = await prisma.payment.findUnique({
    where: { id: paymentId },
    include: { booking: true },
  });
  if (!payment) throw Object.assign(new Error('Payment not found'), { name: 'ValidationError' });
  if (payment.status !== 'COMPLETED') {
    throw Object.assign(new Error('Can only refund completed payments'), { name: 'ValidationError' });
  }

  const updated = await prisma.payment.update({
    where: { id: paymentId },
    data: { status: 'REFUNDED', failureReason: reason },
  });

  await prisma.booking.update({
    where: { id: payment.bookingId },
    data: { status: 'CANCELLED' },
  });

  const venue = await prisma.venue.findUnique({ where: { id: payment.booking.venueId } });
  notifications.refundProcessed(updated, payment.booking, venue).catch(console.error);

  return formatPaymentResponse(updated, 'Refund processed');
};

const getUserPayments = async (userId) => {
  return prisma.payment.findMany({
    where: { booking: { customerId: userId } },
    include: { booking: { select: { venue: { select: { name: true } } } } },
    orderBy: { createdAt: 'desc' },
  });
};

const getVendorPayments = async (vendorId) => {
  return prisma.payment.findMany({
    where: { booking: { venue: { vendorId } } },
    include: {
      booking: {
        select: {
          venue: { select: { name: true } },
          customer: { select: { firstName: true, lastName: true } },
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  });
};

const getPaymentByReference = async (reference) => {
  const payment = await prisma.payment.findUnique({
    where: { reference },
    include: { booking: true },
  });
  if (!payment) throw Object.assign(new Error('Payment not found'), { name: 'ValidationError' });
  return payment;
};

const formatPaymentResponse = (payment, message) => ({
  id: payment.id,
  reference: payment.reference,
  transactionId: payment.transactionId,
  amount: payment.amount,
  status: payment.status,
  paymentMethod: payment.paymentMethod,
  message,
});

module.exports = {
  initiatePayment, verifyPayment, processRefund,
  getUserPayments, getVendorPayments, getPaymentByReference,
};
