import { env } from '../config/env.js';
import { prisma } from '../config/prisma.js';
import { ApiError } from '../utils/ApiError.js';

export async function listCategories() {
  if (!env.hasDatabaseUrl) {
    throw new ApiError(
      503,
      'PostgreSQL database is not configured. Set DATABASE_URL in backend/.env.',
      'DATABASE_NOT_CONFIGURED'
    );
  }

  const categories = await prisma.category.findMany({
    where: { isActive: true },
    orderBy: [{ sortOrder: 'asc' }, { nameEn: 'asc' }],
    select: {
      id: true,
      slug: true,
      nameEn: true,
      nameKm: true,
      descriptionEn: true,
      descriptionKm: true,
      imageUrl: true,
      sortOrder: true,
    },
  });

  return categories;
}
