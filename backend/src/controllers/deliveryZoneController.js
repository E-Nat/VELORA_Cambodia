import { listDeliveryZones } from '../services/deliveryZoneService.js';
import { sendSuccess } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getDeliveryZones = asyncHandler(async (_req, res) => {
  const zones = await listDeliveryZones();
  return sendSuccess(res, {
    data: zones,
    meta: { total: zones.length },
  });
});
