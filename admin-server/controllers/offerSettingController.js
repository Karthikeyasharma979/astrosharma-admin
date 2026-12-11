const OfferSetting = require('../models/OfferSetting');

// The website's built-in offers that can be changed here. Same list as OFFER_KEYS in the website's
// src/utils/festivalOffers.js: update both together. Saturday's SHUBH20 follows standing:SHUBH20.
const OFFER_KEYS = new Set([
    'standing:FIRSTASTRO', 'standing:SHUBH20', 'standing:LOYALTY25',
    'weekday:0', 'weekday:1', 'weekday:2', 'weekday:3', 'weekday:4', 'weekday:5',
    'festival:diwali', 'festival:navratri', 'festival:karwachauth', 'festival:kartik_purnima',
    'festival:sankranti', 'festival:vasant_panchami', 'festival:shivratri', 'festival:ugadi',
    'festival:ramnavami', 'festival:gurupurnima', 'festival:rakhi', 'festival:ganesh'
]);

const isWholeNumber = (value, min, max = Infinity) => Number.isInteger(value) && value >= min && value <= max;
const toNumber = (value) => (value === '' || value === null || value === undefined ? null : Number(value));

// @desc    Saved discount changes for the website's built-in offers
// @route   GET /api/admin/offer-settings
// @access  Private/Admin
const getOfferSettings = async (req, res) => {
    try {
        const settings = await OfferSetting.find({}).lean();
        res.json(settings);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to fetch offer settings' });
    }
};

// @desc    Change a built-in offer's discount. The website and its server use it from the next quote.
// @route   PUT /api/admin/offer-settings/:key
// @access  Private/Admin
const saveOfferSetting = async (req, res) => {
    const { key } = req.params;
    if (!OFFER_KEYS.has(key)) return res.status(404).json({ message: 'Unknown offer' });

    const fields = {
        discountType: req.body.discountType,
        discountValue: toNumber(req.body.discountValue),
        minAmount: toNumber(req.body.minAmount) ?? 0
    };

    if (fields.discountType === 'percentage') {
        if (!isWholeNumber(fields.discountValue, 1, 100)) {
            return res.status(400).json({ message: 'Percentage discount must be a whole number from 1 to 100.' });
        }
    } else if (fields.discountType === 'flat') {
        if (!isWholeNumber(fields.discountValue, 1)) {
            return res.status(400).json({ message: 'Flat discount must be a whole number of rupees, at least ₹1.' });
        }
    } else {
        return res.status(400).json({ message: 'Please choose a discount type.' });
    }
    if (!isWholeNumber(fields.minAmount, 0)) {
        return res.status(400).json({ message: 'Minimum order must be a whole number of rupees.' });
    }

    try {
        const setting = await OfferSetting.findOneAndUpdate(
            { key },
            { key, ...fields },
            { upsert: true, returnDocument: 'after', runValidators: true, setDefaultsOnInsert: true }
        ).lean();
        res.json(setting);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to save this offer' });
    }
};

// @desc    Put a built-in offer back to the amount written in the website code
// @route   DELETE /api/admin/offer-settings/:key
// @access  Private/Admin
const resetOfferSetting = async (req, res) => {
    const { key } = req.params;
    if (!OFFER_KEYS.has(key)) return res.status(404).json({ message: 'Unknown offer' });

    try {
        await OfferSetting.deleteOne({ key });
        res.json({ message: 'Offer reset to default' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to reset this offer' });
    }
};

module.exports = { getOfferSettings, saveOfferSetting, resetOfferSetting };
