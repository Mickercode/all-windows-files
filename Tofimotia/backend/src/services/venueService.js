const { prisma } = require('../config/database');

const getAllVenues = async () => {
  return prisma.venue.findMany({
    where: { isActive: true },
    include: { vendor: { select: { id: true, firstName: true, lastName: true } } },
  });
};

const getVenueById = async (id) => {
  const venue = await prisma.venue.findUnique({
    where: { id },
    include: {
      vendor: { select: { id: true, firstName: true, lastName: true, email: true } },
      reviews: { include: { user: { select: { firstName: true, lastName: true } } } },
    },
  });
  if (!venue) throw Object.assign(new Error('Venue not found'), { name: 'ValidationError' });
  return venue;
};

const searchVenues = async ({ location, minCapacity, maxCapacity, minPrice, maxPrice }) => {
  const where = { isActive: true };

  if (location) where.location = { contains: location, mode: 'insensitive' };
  if (minCapacity) where.capacity = { ...where.capacity, gte: parseInt(minCapacity) };
  if (maxCapacity) where.capacity = { ...where.capacity, lte: parseInt(maxCapacity) };
  if (minPrice) where.pricePerHour = { ...where.pricePerHour, gte: parseFloat(minPrice) };
  if (maxPrice) where.pricePerHour = { ...where.pricePerHour, lte: parseFloat(maxPrice) };

  return prisma.venue.findMany({
    where,
    include: { vendor: { select: { id: true, firstName: true, lastName: true } } },
  });
};

const checkAvailability = async (venueId, startDatetime, endDatetime) => {
  const conflicts = await prisma.booking.findMany({
    where: {
      venueId,
      status: { in: ['CONFIRMED', 'PENDING'] },
      startDatetime: { lt: new Date(endDatetime) },
      endDatetime: { gt: new Date(startDatetime) },
    },
  });
  return conflicts.length === 0;
};

const createVenue = async (vendorId, data) => {
  return prisma.venue.create({
    data: { ...data, vendorId },
  });
};

const updateVenue = async (id, vendorId, data) => {
  const venue = await prisma.venue.findUnique({ where: { id } });
  if (!venue) throw Object.assign(new Error('Venue not found'), { name: 'ValidationError' });
  if (venue.vendorId !== vendorId) {
    throw Object.assign(new Error('Not authorized to update this venue'), { name: 'ValidationError' });
  }
  return prisma.venue.update({ where: { id }, data });
};

const deleteVenue = async (id, vendorId) => {
  const venue = await prisma.venue.findUnique({ where: { id } });
  if (!venue) throw Object.assign(new Error('Venue not found'), { name: 'ValidationError' });
  if (venue.vendorId !== vendorId) {
    throw Object.assign(new Error('Not authorized to delete this venue'), { name: 'ValidationError' });
  }
  return prisma.venue.delete({ where: { id } });
};

const getVenuesByVendor = async (vendorId) => {
  return prisma.venue.findMany({ where: { vendorId } });
};

module.exports = {
  getAllVenues, getVenueById, searchVenues, checkAvailability,
  createVenue, updateVenue, deleteVenue, getVenuesByVendor,
};
