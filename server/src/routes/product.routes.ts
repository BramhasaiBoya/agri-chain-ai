import express from 'express';
import { getProducts, getProductById, createProduct, deleteProduct } from '../controllers/product.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = express.Router();

router.get('/', getProducts);
router.get('/:id', getProductById);
router.post('/', authenticate, createProduct);
router.delete('/:id', authenticate, deleteProduct);

export default router;
