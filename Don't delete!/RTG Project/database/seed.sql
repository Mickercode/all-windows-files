-- RTG Feeds Commerce Platform - Seed Data
-- Run after schema.sql to populate sample data

-- Users (passwords are bcrypt hashes of the plain text noted in comments)
-- In production, create users through the registration flow instead
INSERT INTO users (name, email, password_hash, role, credit_limit) VALUES
    ('RTG Admin', 'admin@rtgfeeds.com',
     '$2a$10$placeholder', 'admin', 0),  -- password: admin123
    ('David Driver', 'driver@rtgfeeds.com',
     '$2a$10$placeholder', 'driver', 0),  -- password: driver123
    ('Mary Okafor', 'mary@example.com',
     '$2a$10$placeholder', 'customer', 50000.00),  -- password: customer123
    ('Ade Bakare', 'ade@example.com',
     '$2a$10$placeholder', 'customer', 100000.00),  -- password: customer123
    ('Chidi Farms', 'chidi@example.com',
     '$2a$10$placeholder', 'customer', 200000.00);  -- password: customer123

-- Swine Feed Products (images match product context)
INSERT INTO products (name, description, category, price, stock, image_url) VALUES
    ('Pig Starter Feed (25kg)',
     'High-energy starter feed formulated for piglets from weaning up to 8 weeks. Supports rapid early growth and immune development.',
     'Swine Starter', 12500.00, 150,
     'https://images.unsplash.com/photo-1574169208507-84376144848b?w=400&h=300&fit=crop'),

    ('Pig Grower Feed (25kg)',
     'Balanced grower feed for pigs aged 8-16 weeks. Optimized protein-to-energy ratio for lean muscle development.',
     'Swine Grower', 11200.00, 200,
     'https://images.unsplash.com/photo-1593179528707-dc874d768823?w=400&h=300&fit=crop'),

    ('Pig Finisher Feed (25kg)',
     'Finisher feed for pigs 16 weeks to market weight. Maximizes feed conversion and final body weight.',
     'Swine Finisher', 10800.00, 180,
     'https://images.unsplash.com/photo-1606567595334-d39972c85dbe?w=400&h=300&fit=crop'),

    ('Sow & Boar Feed (25kg)',
     'Specialized feed for breeding stock. Supports reproductive health, gestation, and lactation performance.',
     'Breeding Stock', 13500.00, 100,
     'https://images.unsplash.com/photo-1570750634838-078a496b6184?w=400&h=300&fit=crop'),

    ('Pig Premix Concentrate (10kg)',
     'Vitamin and mineral premix concentrate for custom feed formulation. Mix with grains for a complete diet.',
     'Supplements', 18000.00, 80,
     'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400&h=300&fit=crop'),

    ('Piglet Creep Feed (10kg)',
     'Highly palatable creep feed for suckling piglets. Eases weaning transition and boosts early weight gain.',
     'Swine Starter', 8500.00, 120,
     'https://images.unsplash.com/photo-1574169208507-84376144848b?w=400&h=300&fit=crop'),

    ('Pig Grower-Finisher Feed (50kg)',
     'Bulk 50kg bag of combined grower-finisher feed. Cost-effective option for commercial operations.',
     'Swine Grower', 20500.00, 300,
     'https://images.unsplash.com/photo-1604848698030-c434ba08ece1?w=400&h=300&fit=crop'),

    ('Pig Starter Feed (50kg)',
     'Bulk 50kg bag of starter feed for larger operations. Same premium formulation in a bigger bag.',
     'Swine Starter', 23000.00, 100,
     'https://images.unsplash.com/photo-1574169208507-84376144848b?w=400&h=300&fit=crop'),

    ('Maize (50kg)',
     'Dried yellow maize for on-farm feed formulation. Consistent quality, low moisture content.',
     'Raw Materials', 22000.00, 500,
     'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=400&h=300&fit=crop'),

    ('Soybean Meal (25kg)',
     'High-protein soybean meal for feed mixing. 44% crude protein, ideal for swine diet supplementation.',
     'Raw Materials', 15000.00, 250,
     'https://images.unsplash.com/photo-1599839575338-31b11ae5f0e0?w=400&h=300&fit=crop');
