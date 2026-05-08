require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
const rateLimit = require('express-rate-limit');

const { errorHandler } = require('./server/middleware/errorHandler');

// Route imports
const authRoutes = require('./server/routes/auth');
const productRoutes = require('./server/routes/products');
const orderRoutes = require('./server/routes/orders');
const paymentRoutes = require('./server/routes/payments');
const creditRoutes = require('./server/routes/credit');
const deliveryRoutes = require('./server/routes/delivery');
const adminRoutes = require('./server/routes/admin');
const uploadRoutes = require('./server/routes/upload');

const app = express();
const PORT = process.env.PORT || 3000;

// ---------------------
// Middleware
// ---------------------
app.use(helmet({
    contentSecurityPolicy: false // Allow inline scripts in dev
}));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rate limiting on auth endpoints
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 20,
    message: { success: false, message: 'Too many requests, please try again later' }
});

// ---------------------
// Static file serving
// ---------------------
app.use('/', express.static(path.join(__dirname, 'public/customer')));
app.use('/admin', express.static(path.join(__dirname, 'public/admin')));
app.use('/driver', express.static(path.join(__dirname, 'public/driver')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ---------------------
// API Routes
// ---------------------
app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/credit', creditRoutes);
app.use('/api/delivery', deliveryRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/upload', uploadRoutes);

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ---------------------
// SPA fallback for each interface
// ---------------------
app.get('/admin/*path', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/admin/index.html'));
});
app.get('/driver/*path', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/driver/index.html'));
});

// ---------------------
// 404 fallback for customer site
// ---------------------
app.use((req, res, next) => {
    // Only serve 404 page for non-API, non-admin, non-driver routes
    if (!req.path.startsWith('/api/') && !req.path.startsWith('/admin') && !req.path.startsWith('/driver')) {
        return res.status(404).sendFile(path.join(__dirname, 'public/customer/404.html'));
    }
    next();
});

// ---------------------
// Error handling
// ---------------------
app.use(errorHandler);

// ---------------------
// Start server (only when not on Vercel)
// ---------------------
if (!process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log(`RTG Server running on http://localhost:${PORT}`);
        console.log(`Customer app: http://localhost:${PORT}`);
        console.log(`Admin dashboard: http://localhost:${PORT}/admin`);
        console.log(`Driver interface: http://localhost:${PORT}/driver`);
    });
}

// Export for Vercel serverless
module.exports = app;
