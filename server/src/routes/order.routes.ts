import express from 'express';
import { getOrders, createOrder, updateOrderStatus } from '../controllers/order.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = express.Router();

router.get('/', authenticate, getOrders);
router.post('/', authenticate, createOrder);
router.patch('/:id/status', authenticate, updateOrderStatus);

export default router;
