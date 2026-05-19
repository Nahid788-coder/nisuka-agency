import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        slug: { type: String, unique: true, lowercase: true, index: true },
        category: {
            type: String,
            enum: ['structural-steel', 'precision-machined', 'fasteners', 'industrial-pipes', 'sheet-metal', 'custom-fabrication'],
            required: true,
        },
        tagline: { type: String, required: true },
        description: { type: String, required: true },
        coverImage: { type: String, required: true },
        images: [String],
        // Base unit price (per kg / per piece) used for live RFQ estimation
        basePrice: { type: Number, required: true, min: 0 },
        priceUnit: { type: String, enum: ['per-kg', 'per-piece', 'per-meter', 'per-sq-ft'], default: 'per-kg' },
        // Materials options for the calculator
        materials: [{
            name: String,
            multiplier: Number, // 1 = base, 1.4 = 40% more, etc.
        }],
        finishes: [{
            name: String,
            multiplier: Number,
        }],
        leadTimeDays: { type: Number, default: 14 },
        minQuantity: { type: Number, default: 1 },
        certifications: [String],
        applications: [String],
        specs: [{ key: String, value: String }],
        featured: { type: Boolean, default: false },
        active: { type: Boolean, default: true },
    },
    { timestamps: true }
);

productSchema.pre('validate', function () {
    if (!this.slug && this.name) {
        this.slug = this.name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '');
    }
});

export default mongoose.model('Product', productSchema);
