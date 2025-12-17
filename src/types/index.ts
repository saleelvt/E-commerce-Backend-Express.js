import { Document } from 'mongoose';

export interface IProduct extends Document {
    name: string;
    slug: string;
    description: string;
    price: number;
    category: string;
    gender: 'Men' | 'Women' | 'Unisex' | 'Kids';
    imageUrl: string;
    stock: number;
    featured: boolean;
    createdAt: Date;
    updatedAt: Date;
}



