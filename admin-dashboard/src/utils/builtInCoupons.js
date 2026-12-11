// Copy of the codes built into the main website (Astro: src/utils/festivalOffers.js), with their default amounts.
// The codes, rules and dates live in the website's code. Only the discount and minimum order can be changed
// here: those changes are saved as offer settings, keyed like OFFER_KEYS in festivalOffers.js.
// Keep this list in step with festivalOffers.js, OFFER_KEYS in admin-server/controllers/offerSettingController.js
// and RESERVED_CODES in admin-server/controllers/couponController.js.

export const STANDING_CODES = [
    {
        key: 'standing:FIRSTASTRO',
        code: 'FIRSTASTRO',
        aliases: ['WELCOME50', 'PRATHAM101', 'NEWUSER', 'WELCOME', 'FIRST'],
        name: 'New customer welcome',
        rule: 'First-time customers only',
        discountType: 'dynamic_welcome',
        discountValue: 101,
        minAmount: 100
    },
    {
        key: 'standing:SHUBH20',
        code: 'SHUBH20',
        aliases: ['FESTIVAL20', 'UTSAV20'],
        name: 'Shubh Muhurtham offer',
        rule: 'Anyone, every day (also the Saturday code)',
        discountType: 'percentage',
        discountValue: 20,
        minAmount: 100
    },
    {
        key: 'standing:LOYALTY25',
        code: 'LOYALTY25',
        aliases: ['VIPLOYALTY', 'VALUEDCLIENT', 'PARAM25', 'RETURNING', 'LOYALTY', 'VIP'],
        name: 'Returning customer loyalty',
        rule: 'After 2 paid bookings, then every other booking',
        discountType: 'percentage',
        discountValue: 25,
        minAmount: 100
    }
];

// Index = day of week in Indian time (0 = Sunday). Each code works only on its day.
// Saturday's SHUBH20 is the always-on SHUBH20 above, so it has no setting of its own.
const weekday = (day, index, code, aliases) => ({
    key: `weekday:${index}`, day, code, aliases, discountType: 'percentage', discountValue: 20, minAmount: 100
});
export const WEEKDAY_CODES = [
    weekday('Sunday', 0, 'SURYA20', ['RAVIVAR', 'BHANUVAR', 'ADIVARAM', 'SURYA']),
    weekday('Monday', 1, 'SHIVOHAM', ['SOMVAR', 'SHIVAY', 'SOMAVARAM', 'SHIVA']),
    weekday('Tuesday', 2, 'MANGALVAR', ['HANUMAN', 'MANGAL', 'MANGALAVARAM', 'KUJA']),
    weekday('Wednesday', 3, 'BUDHA20', ['BUDHAVAR', 'GANESHA', 'BUDHAVARAM', 'BUDHA']),
    weekday('Thursday', 4, 'GURUKRIPA', ['GURUVAR', 'BRIHASPATI', 'GURUVARAM', 'GURU']),
    weekday('Friday', 5, 'LAKSHMI20', ['SHUKRAVAR', 'LAKSHMI', 'SHUKRAVARAM', 'SHUKRA20', 'MAHALAKSHMI']),
    { ...weekday('Saturday', 6, 'SHUBH20', ['SHANIVAR', 'SHANI', 'SHANIVARAM']), key: 'standing:SHUBH20' }
];

// Festival codes work only inside their date windows (inclusive, Indian time).
const festival = (id, code, name, discountType, discountValue, windows, minAmount = 100) => ({
    key: `festival:${id}`, code, name, discountType, discountValue, minAmount, windows
});
export const FESTIVAL_CODES = [
    festival('diwali', 'DIWALI30', 'Deepavali', 'percentage', 30, [['2026-11-01', '2026-11-10'], ['2027-10-22', '2027-10-31']]),
    festival('kartik_purnima', 'KARTIKA25', 'Kartika Masam', 'percentage', 25, [['2026-11-11', '2026-12-08'], ['2027-11-01', '2027-11-28']]),
    festival('sankranti', 'SURYA20', 'Makar Sankranti', 'percentage', 20, [['2027-01-08', '2027-01-16']]),
    festival('vasant_panchami', 'VIDYA20', 'Vasant Panchami', 'percentage', 20, [['2027-02-04', '2027-02-12']]),
    festival('shivratri', 'SHIVOHAM', 'Maha Shivratri', 'flat', 101, [['2027-02-27', '2027-03-07']], 101),
    festival('ugadi', 'UGADI25', 'Ugadi', 'percentage', 25, [['2027-03-31', '2027-04-08']]),
    festival('ramnavami', 'SRIRAMA20', 'Sri Rama Navami', 'percentage', 20, [['2027-04-08', '2027-04-16']]),
    festival('gurupurnima', 'GURUKRIPA', 'Guru Purnima', 'percentage', 20, [['2027-07-11', '2027-07-19']]),
    festival('rakhi', 'RAKSHA20', 'Raksha Bandhan', 'percentage', 20, [['2027-08-10', '2027-08-18']]),
    festival('ganesh', 'GANESHA25', 'Vinayaka Chavithi', 'percentage', 25, [['2027-08-27', '2027-09-05']]),
    festival('navratri', 'NAVRATRI25', 'Navratri & Dussehra', 'percentage', 25, [['2027-09-30', '2027-10-10']]),
    festival('karwachauth', 'SOUBHAGYA25', 'Karwa Chauth', 'percentage', 25, [['2027-10-11', '2027-10-19']])
];

/** The offer as the website uses it: its default amounts, or the saved change if there is one */
export const withSetting = (offer, settingsByKey) => {
    const setting = settingsByKey[offer.key];
    return setting
        ? { ...offer, discountType: setting.discountType, discountValue: setting.discountValue, minAmount: setting.minAmount, isChanged: true }
        : { ...offer, isChanged: false };
};

export const describeDiscount = ({ discountType, discountValue }) => {
    if (discountType === 'dynamic_welcome') return '₹50 off ₹101 consultation, ₹101 off others';
    return discountType === 'percentage' ? `${discountValue}% off` : `₹${discountValue} off`;
};
