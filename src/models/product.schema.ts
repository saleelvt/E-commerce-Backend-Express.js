import mongoose, { Schema } from 'mongoose';
import { IProduct } from '../types/index';

const productSchema = new Schema<IProduct>(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        slug: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
        },
        description: {
            type: String,
            required: true,
        },
        price: {
            type: Number,
            required: true,
            min: 0,
        },
        category: {
            type: String,
            required: true,
        },
        gender: {
            type: String,
            enum: ['Men', 'Women', 'Unisex', 'Kids'],
            required: true,
            default: 'Unisex',
        },
        imageUrl: {
            type: String,
            required: true,
        },
        stock: {
            type: Number,
            required: true,
            min: 0,
            default: 0,
        },
        featured: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

productSchema.index({ category: 1 });
productSchema.index({ gender: 1 });
productSchema.index({ featured: 1 });
productSchema.index({ slug: 1 });

export default mongoose.model<IProduct>('Product', productSchema);
