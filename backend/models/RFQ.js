import mongoose from 'mongoose';

const rfqSchema = new mongoose.Schema(
    {
        rfqNumber: { type: String, unique: true, index: true },
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
        productName: String,

        // Customer / company
        customerName: { type: String, required: true },
        customerEmail: { type: String, required: true },
        customerPhone: { type: String, required: true },
        company: String,
        country: { type: String, default: 'India' },

        // Specs from calculator
        material: String,
        materialMultiplier: { type: Number, default: 1 },
        finish: String,
        finishMultiplier: { type: Number, default: 1 },
        dimensions: String,
        quantity: { type: Number, required: true, min: 1 },
        leadTime: { type: String, enum: ['standard', 'expedited', 'urgent'], default: 'standard' },
        leadMultiplier: { type: Number, default: 1 },
        notes: String,

        // Pricing breakdown
        basePrice: Number,
        unitPrice: Number,
        subtotal: Number,
        taxes: Number,
        total: Number,

        status: {
            type: String,
            enum: ['pending', 'reviewed', 'quoted', 'won', 'lost'],
            default: 'pending',
        },
    },
    { timestamps: true }
);

rfqSchema.pre('validate', async function () {
    if (!this.rfqNumber) {
        const stamp = Date.now().toString().slice(-6);
        const rand = Math.floor(Math.random() * 900 + 100);
        this.rfqNumber = `HX-${stamp}-${rand}`;
    }
});

export default mongoose.model('RFQ', rfqSchema);
