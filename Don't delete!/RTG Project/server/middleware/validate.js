function validate(schema) {
    return (req, res, next) => {
        const errors = [];

        for (const [field, rules] of Object.entries(schema)) {
            const value = req.body[field];

            if (rules.required && (value === undefined || value === null || value === '')) {
                errors.push(`${field} is required`);
                continue;
            }

            if (value !== undefined && value !== null && value !== '') {
                if (rules.type === 'string' && typeof value !== 'string') {
                    errors.push(`${field} must be a string`);
                }
                if (rules.type === 'number' && typeof value !== 'number') {
                    errors.push(`${field} must be a number`);
                }
                if (rules.min !== undefined && value.length < rules.min) {
                    errors.push(`${field} must be at least ${rules.min} characters`);
                }
                if (rules.max !== undefined && value.length > rules.max) {
                    errors.push(`${field} must be at most ${rules.max} characters`);
                }
                if (rules.pattern && !rules.pattern.test(value)) {
                    errors.push(`${field} format is invalid`);
                }
                if (rules.validator && !rules.validator(value)) {
                    errors.push(rules.validatorMessage || `${field} is invalid`);
                }
            }
        }

        if (errors.length > 0) {
            return res.status(400).json({ success: false, message: errors.join(', ') });
        }

        next();
    };
}

module.exports = { validate };
