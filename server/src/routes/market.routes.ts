import express from 'express';
import { getMarketPrices, getMatches, getSystemStats } from '../controllers/market.controller';

const router = express.Router();

router.get('/prices', getMarketPrices);
router.get('/matches', getMatches);
router.get('/stats', getSystemStats);

export default router;
