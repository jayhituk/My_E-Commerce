const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
    {
        // --- 1. Basic Details ---
        name: {
            type: String,
            required: true,
            trim: true,
        },
        shortDescription: {
            type: String,
            maxlength: 200,
        },
        description: {
            type: String,
            required: true,
        },
        images: [
            {
                url: { type: String, required: true },
                alt: { type: String, default: '' },
            },
        ],
        videos: [
            {
                url: { type: String, required: true },
                thumbnail: { type: String, default: '' }, // Poster image URL
                title: { type: String, default: '' },     // e.g., "Unboxing video" ya "360 view"
                duration: { type: Number },               // seconds me (optional)
            },
        ],
        slug: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        // --- 2. Pricing & Stock ---
        price: {
            type: Number,
            required: true,
            min: 0,
        },
        discountPrice: {
            type: Number,
            default: null,
        },
        stock: {
            type: Number,
            required: true,
            default: 0,
        },

        // --- 3. Category & Gift Filters (Sabse Important) ---
        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Category',
            required: true,
        },
        occasions: [
            {
                type: String,
                enum: [
                    'Birthday',
                    'Anniversary',
                    'Wedding',
                    'Valentine',
                    'Diwali',
                    'Raksha Bandhan',
                    'Mother\'s Day',
                    'Father\'s Day',
                    'Housewarming',
                    'Corporate',
                    'Christmas',
                    'Christmas Chocolates',
                ],
            },
        ],
        recipients: [
            {
                type: String,
                enum: ['Him', 'Her', 'Kids', 'Friends', 'Parents', 'Partner', 'Colleagues'],
            },
        ],
        tags: [String], // e.g., ["handmade", "eco-friendly", "under-500", "luxury"]

        // --- 4. Personalization / Customization ---
        isCustomizable: {
            type: Boolean,
            default: false,
        },
        customizationOptions: {
            allowText: { type: Boolean, default: false }, // Naam ya quote print karne ke liye
            maxTextLength: { type: Number, default: 25 },
            allowImageUpload: { type: Boolean, default: false }, // Photo mug/frame ke liye
            maxImages: { type: Number, default: 0 },
            extraCharge: { type: Number, default: 0 },
        },

        // --- 5. Gift Add-ons & Delivery ---
        giftOptions: {
            giftWrapAvailable: { type: Boolean, default: true },
            giftWrapCharge: { type: Number, default: 0 },
            freeGreetingCard: { type: Boolean, default: true },
        },

        // --- 6. Variants (Optional: Color, Size, Combo) ---
        variants: [
            {
                label: String, // e.g., "Red / Medium" ya "Pack of 2"
                price: Number,
                stock: Number,
                sku: String,
            },
        ],

        // --- 7. Reviews & Status ---
        ratings: {
            average: { type: Number, default: 0, min: 0, max: 5 },
            count: { type: Number, default: 0 },
        },
        isFeatured: {
            type: Boolean,
            default: false,
        },
        isActive: {
            type: Boolean,
            default: true,
        },
    },
    { timestamps: true }
);

// Fast searching & filtering ke liye indexes
productSchema.index({ name: 'text', tags: 'text', description: 'text' });
productSchema.index({ occasions: 1, price: 1 });
productSchema.index({ recipients: 1, price: 1 });


module.exports = mongoose.model('Product', productSchema);
