import express from 'express';
import {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    getProductsByCategory,
    searchProducts
} from '../controllers/productController.js';

const router = express.Router();

// Product routes
router.post('/', createProduct);
router.get('/', getAllProducts);
router.get('/category/:category', getProductsByCategory);
router.get('/search/:query', searchProducts);
router.get('/:id', getProductById);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);

export default router;