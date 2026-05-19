import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        slug: { type: String, unique: true, lowercase: true, index: true },
        client: { type: String, required: true },
        sector: {
            type: String,
            enum: ['oil-gas', 'infrastructure', 'aerospace', 'automotive', 'energy', 'marine', 'construction'],
            required: true,
        },
        location: String,
        year: Number,
        coverImage: { type: String, required: true },
        images: [String],
        summary: { type: String, required: true },
        challenge: String,
        solution: String,
        outcome: String,
        stats: [{ label: String, value: String }],
        featured: { type: Boolean, default: false },
        published: { type: Boolean, default: true },
    },
    { timestamps: true }
);

projectSchema.pre('validate', function () {
    if (!this.slug && this.name) {
        this.slug = this.name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '');
    }
});

export default mongoose.model('Project', projectSchema);
