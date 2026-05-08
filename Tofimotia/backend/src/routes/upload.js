const express = require('express');
const router = express.Router();
const multer = require('multer');
const { authenticate, authorize } = require('../middleware/auth');
const { uploadImage, uploadAvatar } = require('../services/uploadService');
const { prisma } = require('../config/database');

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) cb(null, true);
    else cb(new Error('Only image files are allowed'), false);
  },
});

// POST /api/v1/upload/venue-image/:venueId — upload venue image
router.post('/venue-image/:venueId', authenticate, authorize('VENDOR', 'ADMIN'), upload.single('image'), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: 'No image provided' });

    const venueId = parseInt(req.params.venueId);
    const venue = await prisma.venue.findUnique({ where: { id: venueId } });
    if (!venue) return res.status(404).json({ success: false, message: 'Venue not found' });
    if (venue.vendorId !== req.user.id) return res.status(403).json({ success: false, message: 'Not authorized' });

    const result = await uploadImage(req.file.buffer, 'tofimotia/venues');
    const images = Array.isArray(venue.images) ? venue.images : [];
    images.push(result.url);

    await prisma.venue.update({ where: { id: venueId }, data: { images } });

    res.json({ success: true, data: { url: result.url, images } });
  } catch (err) { next(err); }
});

// POST /api/v1/upload/venue-images/:venueId — upload multiple venue images
router.post('/venue-images/:venueId', authenticate, authorize('VENDOR', 'ADMIN'), upload.array('images', 10), async (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) return res.status(400).json({ success: false, message: 'No images provided' });

    const venueId = parseInt(req.params.venueId);
    const venue = await prisma.venue.findUnique({ where: { id: venueId } });
    if (!venue) return res.status(404).json({ success: false, message: 'Venue not found' });
    if (venue.vendorId !== req.user.id) return res.status(403).json({ success: false, message: 'Not authorized' });

    const uploads = await Promise.all(req.files.map(f => uploadImage(f.buffer, 'tofimotia/venues')));
    const newUrls = uploads.map(u => u.url);
    const images = Array.isArray(venue.images) ? [...venue.images, ...newUrls] : newUrls;

    await prisma.venue.update({ where: { id: venueId }, data: { images } });

    res.json({ success: true, data: { urls: newUrls, images } });
  } catch (err) { next(err); }
});

// POST /api/v1/upload/avatar — upload user avatar
router.post('/avatar', authenticate, upload.single('avatar'), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: 'No image provided' });

    const result = await uploadAvatar(req.file.buffer);
    const profileData = { ...(req.user.profileData || {}), avatar: result.url };
    await prisma.user.update({ where: { id: req.user.id }, data: { profileData } });

    res.json({ success: true, data: { url: result.url } });
  } catch (err) { next(err); }
});

// POST /api/v1/upload/document — upload vendor document
router.post('/document', authenticate, authorize('VENDOR', 'ADMIN'), upload.single('document'), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: 'No file provided' });

    const result = await uploadImage(req.file.buffer, 'tofimotia/documents');
    const vendorInfo = await prisma.vendorInfo.findUnique({ where: { vendorId: req.user.id } });

    if (vendorInfo) {
      const documents = Array.isArray(vendorInfo.documents) ? vendorInfo.documents : [];
      documents.push({ url: result.url, name: req.file.originalname, uploadedAt: new Date().toISOString() });
      await prisma.vendorInfo.update({ where: { vendorId: req.user.id }, data: { documents } });
    }

    res.json({ success: true, data: { url: result.url } });
  } catch (err) { next(err); }
});

module.exports = router;
