const mongoose = require('mongoose');

const blacklistedTokenSchema = new mongoose.Schema({
    token: {
        type: String,
        required: true,
    },
    expireAt: {
        type: Date,
        required: true,
        expires: 0, // This tells MongoDB to automatically delete the document when the expireAt date is reached
    },
}, { timestamps: true });

module.exports = mongoose.model('BlacklistedToken', blacklistedTokenSchema);
