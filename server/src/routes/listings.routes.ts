import express from 'express';

import { getListings } from '../controllers/listings.controller.ts';
const router = express.Router();

router.get('/', getListings);

export default router;