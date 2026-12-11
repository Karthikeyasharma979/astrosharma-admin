// Read-only copy of the codes built into the main website (Astro: src/utils/festivalOffers.js).
// The website checks these in its own code, so they can't be edited from the admin.
// Keep this list in step with festivalOffers.js and RESERVED_CODES in admin-server/controllers/couponController.js.

export const STANDING_CODES = [
    {
        code: 'FIRSTASTRO',
        aliases: ['WELCOME50', 'PRATHAM101', 'NEWUSER', 'WELCOME', 'FIRST'],
        name: 'New customer welcome',
        discount: '₹50 off ₹101 consultation, ₹101 off others',
        rule: 'First-time customers only'
    },
    {
        code: 'SHUBH20',
        aliases: ['FESTIVAL20', 'UTSAV20'],
        name: 'Shubh Muhurtham offer',
        discount: '20% off',
        rule: 'Anyone, every day'
    },
    {
        code: 'LOYALTY25',
        aliases: ['VIPLOYALTY', 'VALUEDCLIENT', 'PARAM25', 'RETURNING', 'LOYALTY', 'VIP'],
        name: 'Returning customer loyalty',
        discount: '25% off',
        rule: 'After 2 paid bookings, then every other booking'
    }
];

// Index = day of week in Indian time (0 = Sunday). Each code works only on its day.
export const WEEKDAY_CODES = [
    { day: 'Sunday', code: 'SURYA20', aliases: ['RAVIVAR', 'BHANUVAR', 'ADIVARAM', 'SURYA'], discount: '20% off' },
    { day: 'Monday', code: 'SHIVOHAM', aliases: ['SOMVAR', 'SHIVAY', 'SOMAVARAM', 'SHIVA'], discount: '20% off' },
    { day: 'Tuesday', code: 'MANGALVAR', aliases: ['HANUMAN', 'MANGAL', 'MANGALAVARAM', 'KUJA'], discount: '20% off' },
    { day: 'Wednesday', code: 'BUDHA20', aliases: ['BUDHAVAR', 'GANESHA', 'BUDHAVARAM', 'BUDHA'], discount: '20% off' },
    { day: 'Thursday', code: 'GURUKRIPA', aliases: ['GURUVAR', 'BRIHASPATI', 'GURUVARAM', 'GURU'], discount: '20% off' },
    { day: 'Friday', code: 'LAKSHMI20', aliases: ['SHUKRAVAR', 'LAKSHMI', 'SHUKRAVARAM', 'SHUKRA20', 'MAHALAKSHMI'], discount: '20% off' },
    { day: 'Saturday', code: 'SHUBH20', aliases: ['SHANIVAR', 'SHANI', 'SHANIVARAM'], discount: '20% off' }
];

// Festival codes work only inside their date windows (inclusive, Indian time). Min. order ₹100 unless noted.
export const FESTIVAL_CODES = [
    { code: 'DIWALI30', name: 'Deepavali', discount: '30% off', windows: [['2026-11-01', '2026-11-10'], ['2027-10-22', '2027-10-31']] },
    { code: 'KARTIKA25', name: 'Kartika Masam', discount: '25% off', windows: [['2026-11-11', '2026-12-08'], ['2027-11-01', '2027-11-28']] },
    { code: 'SURYA20', name: 'Makar Sankranti', discount: '20% off', windows: [['2027-01-08', '2027-01-16']] },
    { code: 'VIDYA20', name: 'Vasant Panchami', discount: '20% off', windows: [['2027-02-04', '2027-02-12']] },
    { code: 'SHIVOHAM', name: 'Maha Shivratri', discount: '₹101 off (min. ₹101)', windows: [['2027-02-27', '2027-03-07']] },
    { code: 'UGADI25', name: 'Ugadi', discount: '25% off', windows: [['2027-03-31', '2027-04-08']] },
    { code: 'SRIRAMA20', name: 'Sri Rama Navami', discount: '20% off', windows: [['2027-04-08', '2027-04-16']] },
    { code: 'GURUKRIPA', name: 'Guru Purnima', discount: '20% off', windows: [['2027-07-11', '2027-07-19']] },
    { code: 'RAKSHA20', name: 'Raksha Bandhan', discount: '20% off', windows: [['2027-08-10', '2027-08-18']] },
    { code: 'GANESHA25', name: 'Vinayaka Chavithi', discount: '25% off', windows: [['2027-08-27', '2027-09-05']] },
    { code: 'NAVRATRI25', name: 'Navratri & Dussehra', discount: '25% off', windows: [['2027-09-30', '2027-10-10']] },
    { code: 'SOUBHAGYA25', name: 'Karwa Chauth', discount: '25% off', windows: [['2027-10-11', '2027-10-19']] }
];
