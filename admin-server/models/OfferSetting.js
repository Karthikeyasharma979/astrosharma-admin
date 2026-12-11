const mongoose = require('mongoose');

// Discount changes for the website's built-in offers. Saved here; the main AstroSharma server reads them to price bookings.
// Keep both copies of this schema in step. The keys are OFFER_KEYS in the website's src/utils/festivalOffers.js.
const offerSettingSchema = new mongoose.Schema({
    key: { type: String, required: true, unique: true, trim: true },
    discountType: { type: String, enum: ['percentage', 'flat'], required: true },
    discountValue: { type: Number, required: true },
    minAmount: { type: Number, default: 0 }
}, {
    timestamps: true
});

module.exports = mongoose.model('OfferSetting', offerSettingSchema);
