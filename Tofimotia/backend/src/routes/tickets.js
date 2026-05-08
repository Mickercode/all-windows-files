const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { prisma } = require('../config/database');

// POST /api/v1/tickets — create a support ticket
router.post('/', authenticate, async (req, res, next) => {
  try {
    const { type, subject, message } = req.body;
    const ticket = await prisma.supportTicket.create({
      data: {
        userId: req.user.id,
        type: type || 'general',
        subject: subject || type || 'Support Request',
        messages: [{ text: message, from: 'user', date: new Date().toISOString() }],
      },
    });
    res.status(201).json({ success: true, data: ticket });
  } catch (err) { next(err); }
});

// GET /api/v1/tickets — get user's tickets
router.get('/', authenticate, async (req, res, next) => {
  try {
    const tickets = await prisma.supportTicket.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ success: true, data: tickets });
  } catch (err) { next(err); }
});

// GET /api/v1/tickets/:id — get single ticket
router.get('/:id', authenticate, async (req, res, next) => {
  try {
    const ticket = await prisma.supportTicket.findUnique({
      where: { id: parseInt(req.params.id) },
    });
    if (!ticket || ticket.userId !== req.user.id) {
      return res.status(404).json({ success: false, message: 'Ticket not found' });
    }
    res.json({ success: true, data: ticket });
  } catch (err) { next(err); }
});

// PUT /api/v1/tickets/:id/message — add a message to a ticket
router.put('/:id/message', authenticate, async (req, res, next) => {
  try {
    const ticket = await prisma.supportTicket.findUnique({
      where: { id: parseInt(req.params.id) },
    });
    if (!ticket || ticket.userId !== req.user.id) {
      return res.status(404).json({ success: false, message: 'Ticket not found' });
    }

    const messages = Array.isArray(ticket.messages) ? ticket.messages : [];
    messages.push({ text: req.body.message, from: 'user', date: new Date().toISOString() });

    const updated = await prisma.supportTicket.update({
      where: { id: parseInt(req.params.id) },
      data: { messages },
    });
    res.json({ success: true, data: updated });
  } catch (err) { next(err); }
});

module.exports = router;
