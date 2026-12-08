import { Router } from 'express';
import { getDeliveryZones } from '../controllers/deliveryZoneController.js';

const router = Router();

router.get('/', getDeliveryZones);

export default router;
