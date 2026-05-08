const { supabase } = require('../config/supabase');
const { success, error } = require('../utils/response');

// GET /api/products
async function list(req, res, next) {
    try {
        const { category, search, page = 1, limit = 20 } = req.query;
        const offset = (page - 1) * limit;

        let query = supabase
            .from('products')
            .select('*', { count: 'exact' })
            .eq('is_active', true)
            .order('created_at', { ascending: false })
            .range(offset, offset + limit - 1);

        if (category) {
            query = query.eq('category', category);
        }
        if (search) {
            query = query.ilike('name', `%${search}%`);
        }

        const { data, error: dbError, count } = await query;
        if (dbError) return error(res, 'Failed to fetch products', 500);

        return success(res, {
            products: data,
            total: count,
            page: Number(page),
            totalPages: Math.ceil(count / limit)
        });
    } catch (err) {
        next(err);
    }
}

// GET /api/products/categories
async function getCategories(req, res, next) {
    try {
        const { data, error: dbError } = await supabase
            .from('products')
            .select('category')
            .eq('is_active', true);

        if (dbError) return error(res, 'Failed to fetch categories', 500);

        const categories = [...new Set(data.map(p => p.category))];
        return success(res, { categories });
    } catch (err) {
        next(err);
    }
}

// GET /api/products/:id
async function getById(req, res, next) {
    try {
        const { data, error: dbError } = await supabase
            .from('products')
            .select('*')
            .eq('id', req.params.id)
            .eq('is_active', true)
            .single();

        if (dbError || !data) return error(res, 'Product not found', 404);
        return success(res, data);
    } catch (err) {
        next(err);
    }
}

// POST /api/products (admin)
async function create(req, res, next) {
    try {
        const { name, description, category, price, stock, image_url } = req.body;

        if (!name || !category || !price) {
            return error(res, 'Name, category, and price are required');
        }

        const { data, error: dbError } = await supabase
            .from('products')
            .insert({ name, description, category, price, stock: stock || 0, image_url })
            .select()
            .single();

        if (dbError) return error(res, 'Failed to create product', 500);
        return success(res, data, 201);
    } catch (err) {
        next(err);
    }
}

// PUT /api/products/:id (admin)
async function update(req, res, next) {
    try {
        const { name, description, category, price, stock, image_url, is_active } = req.body;

        const updates = {};
        if (name !== undefined) updates.name = name;
        if (description !== undefined) updates.description = description;
        if (category !== undefined) updates.category = category;
        if (price !== undefined) updates.price = price;
        if (stock !== undefined) updates.stock = stock;
        if (image_url !== undefined) updates.image_url = image_url;
        if (is_active !== undefined) updates.is_active = is_active;

        const { data, error: dbError } = await supabase
            .from('products')
            .update(updates)
            .eq('id', req.params.id)
            .select()
            .single();

        if (dbError) return error(res, 'Failed to update product', 500);
        return success(res, data);
    } catch (err) {
        next(err);
    }
}

// DELETE /api/products/:id (admin) - soft delete
async function deactivate(req, res, next) {
    try {
        const { data, error: dbError } = await supabase
            .from('products')
            .update({ is_active: false })
            .eq('id', req.params.id)
            .select()
            .single();

        if (dbError) return error(res, 'Failed to delete product', 500);
        return success(res, { message: 'Product deleted' });
    } catch (err) {
        next(err);
    }
}

module.exports = { list, getCategories, getById, create, update, deactivate };
