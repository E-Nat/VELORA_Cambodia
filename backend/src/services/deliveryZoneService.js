import { env } from '../config/env.js';
import { prisma } from '../config/prisma.js';
import { ApiError } from '../utils/ApiError.js';

export async function listDeliveryZones() {
  if (!env.hasDatabaseUrl) {
    throw new ApiError(
      503,
      'PostgreSQL database is not configured. Set DATABASE_URL in backend/.env.',
      'DATABASE_NOT_CONFIGURED'
    );
  }

  const zones = await prisma.deliveryZone.findMany({
    where: { isActive: true },
    orderBy: [{ feeUsd: 'asc' }, { nameEn: 'asc' }],
    select: {
      id: true,
      code: true,
      nameEn: true,
      nameKm: true,
      feeUsd: true,
      freeAboveUsd: true,
      estimatedDays: true,
    },
  });

  return zones.map((zone) => ({
    ...zone,
    feeUsd: zone.feeUsd.toFixed(2),
    freeAboveUsd: zone.freeAboveUsd ? zone.freeAboveUsd.toFixed(2) : null,
  }));
}
