const { supabase } = require('../config/supabase');
const { success, error } = require('../utils/response');
const path = require('path');
const fs = require('fs');

// POST /api/upload/image
async function uploadImage(req, res, next) {
    try {
        if (!req.file) {
            return error(res, 'No file uploaded');
        }

        const file = req.file;
        const ext = path.extname(file.originalname);
        const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}${ext}`;
        const bucket = 'images';

        // Upload to Supabase Storage
        const { data, error: uploadError } = await supabase.storage
            .from(bucket)
            .upload(filename, file.buffer, {
                contentType: file.mimetype
            });

        if (uploadError) {
            // Fallback: save locally if Supabase storage not configured
            const uploadDir = path.join(__dirname, '../../uploads');
            if (!fs.existsSync(uploadDir)) {
                fs.mkdirSync(uploadDir, { recursive: true });
            }
            const localPath = path.join(uploadDir, filename);
            fs.writeFileSync(localPath, file.buffer);

            return success(res, {
                url: `/uploads/${filename}`,
                filename
            });
        }

        // Get public URL
        const { data: urlData } = supabase.storage.from(bucket).getPublicUrl(filename);

        return success(res, {
            url: urlData.publicUrl,
            filename
        });
    } catch (err) {
        next(err);
    }
}

module.exports = { uploadImage };
