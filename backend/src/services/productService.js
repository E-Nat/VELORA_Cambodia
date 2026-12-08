import { env } from '../config/env.js';
import { prisma } from '../config/prisma.js';
import { ApiError } from '../utils/ApiError.js';

function assertDatabaseConfigured() {
  if (!env.hasDatabaseUrl) {
    throw new ApiError(
      503,
      'PostgreSQL database is not configured. Set DATABASE_URL in backend/.env.',
      'DATABASE_NOT_CONFIGURED'
    );
  }
}

function serializeVariant(variant) {
  return {
    id: variant.id,
    sku: variant.sku,
    labelEn: variant.labelEn,
    labelKm: variant.labelKm,
    weightGrams: variant.weightGrams,
    priceUsd: variant.priceUsd.toFixed(2),
    compareAtUsd: variant.compareAtUsd ? variant.compareAtUsd.toFixed(2) : null,
    stockQuantity: variant.stockQuantity,
    isDefault: variant.isDefault,
  };
}

function serializeProduct(product) {
  return {
    id: product.id,
    slug: product.slug,
    brand: product.brand,
    nameEn: product.nameEn,
    nameKm: product.nameKm,
    subtitleEn: product.subtitleEn,
    subtitleKm: product.subtitleKm,
    descriptionEn: product.descriptionEn,
    descriptionKm: product.descriptionKm,
    highlightsEn: product.highlightsEn,
    highlightsKm: product.highlightsKm,
    isFeatured: product.isFeatured,
    category: product.category
      ? {
          id: product.category.id,
          slug: product.category.slug,
          nameEn: product.category.nameEn,
          nameKm: product.category.nameKm,
        }
      : null,
    images: (product.images || []).map((img) => ({
      id: img.id,
      url: img.url,
      altEn: img.altEn,
      altKm: img.altKm,
      isPrimary: img.isPrimary,
    })),
    specifications: (product.specifications || []).map((spec) => ({
      id: spec.id,
      keyEn: spec.keyEn,
      keyKm: spec.keyKm,
      valueEn: spec.valueEn,
      valueKm: spec.valueKm,
    })),
    variants: (product.variants || []).map(serializeVariant),
  };
}

export async function listProducts({ category, featured, search, page, limit }) {
  assertDatabaseConfigured();

  const where = {
    isActive: true,
    ...(category ? { category: { slug: category, isActive: true } } : {}),
    ...(featured !== undefined ? { isFeatured: featured } : {}),
    ...(search
      ? {
          OR: [
            { nameEn: { contains: search, mode: 'insensitive' } },
            { nameKm: { contains: search, mode: 'insensitive' } },
            { subtitleEn: { contains: search, mode: 'insensitive' } },
            { subtitleKm: { contains: search, mode: 'insensitive' } },
          ],
        }
      : {}),
  };

  const skip = (page - 1) * limit;

  const [items, total] = await Promise.all([
    prisma.product.findMany({
      where,
      skip,
      take: limit,
      orderBy: [{ isFeatured: 'desc' }, { createdAt: 'desc' }],
      include: {
        category: true,
        images: { orderBy: [{ isPrimary: 'desc' }, { sortOrder: 'asc' }] },
        specifications: { orderBy: { sortOrder: 'asc' } },
        variants: {
          where: { isActive: true },
          orderBy: [{ isDefault: 'desc' }, { priceUsd: 'asc' }],
        },
      },
    }),
    prisma.product.count({ where }),
  ]);

  return {
    items: items.map(serializeProduct),
    meta: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit) || 1,
    },
  };
}

export async function getProductBySlug(slug) {
  assertDatabaseConfigured();

  const product = await prisma.product.findFirst({
    where: {
      slug,
      isActive: true,
    },
    include: {
      category: true,
      images: { orderBy: [{ isPrimary: 'desc' }, { sortOrder: 'asc' }] },
      specifications: { orderBy: { sortOrder: 'asc' } },
      variants: {
        where: { isActive: true },
        orderBy: [{ isDefault: 'desc' }, { priceUsd: 'asc' }],
      },
    },
  });

  if (!product) {
    throw new ApiError(404, `Product '${slug}' not found.`, 'PRODUCT_NOT_FOUND');
  }

  return serializeProduct(product);
}
