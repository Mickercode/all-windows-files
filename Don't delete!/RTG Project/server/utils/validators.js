function isValidPhone(phone) {
    // Nigerian phone format: 070/080/081/090/091 + 8 digits
    return /^0[789][01]\d{8}$/.test(phone);
}

function isValidName(name) {
    return typeof name === 'string' && name.trim().length >= 2 && name.trim().length <= 100;
}

function isValidOtp(code) {
    return /^\d{6}$/.test(code);
}

function isValidUUID(id) {
    return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
}

function isPositiveNumber(val) {
    return typeof val === 'number' && val > 0 && isFinite(val);
}

module.exports = { isValidPhone, isValidName, isValidOtp, isValidUUID, isPositiveNumber };
