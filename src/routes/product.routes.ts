import express from 'express';
import {
    getProducts,
    getProductBySlug,
    getProductById,
    getCategories,
    createProduct,
    updateProduct,
    deleteProduct,
} from '../controllers/product.controller';

const router = express.Router();

router.get('/', getProducts);
router.get('/categories', getCategories);
router.get('/id/:id', getProductById);
router.get('/:slug', getProductBySlug);
router.post('/', createProduct);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);

export { router as productRouter };
