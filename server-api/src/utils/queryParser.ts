import { readSelection } from '../../../utils/listingQuery'
import type {
  ProductQueryParams,
  ProductSortOption
} from '../../../types'
import { HttpError } from './httpError'

const VALID_SORT_OPTIONS: readonly ProductSortOption[] = [
  'featured',
  'newest',
  'price_asc',
  'price_desc',
  'rating_desc'
]

const VALID_FACET_VALUES = {
  gender: ['kadin', 'erkek', 'unisex'],
  concentration: ['extrait', 'edp', 'kolonya'],
  isNew: ['true', 'false']
} as const

function parseEnum<T extends string>(raw: string | undefined, field: string, valid: readonly T[]): T | undefined {
  if (raw === undefined) return undefined
  const match = valid.find((value) => value === raw)
  if (match === undefined) {
    throw new HttpError(400, 'INVALID_QUERY_PARAM', `Geçersiz '${field}' parametresi.`, {
      [field]: `Geçerli değerler: ${valid.join(', ')}`
    })
  }
  return match
}

function getSingleString(value: unknown): string | undefined {
  if (typeof value === 'string') {
    const trimmed = value.trim()
    return trimmed.length > 0 ? trimmed : undefined
  }
  return undefined
}

function parsePositiveInt(raw: string | undefined, field: string, fallback: number, max?: number): number {
  if (raw === undefined) return fallback
  const parsed = Number(raw)
  if (!Number.isInteger(parsed) || parsed < 1) {
    throw new HttpError(400, 'INVALID_QUERY_PARAM', `Geçersiz '${field}' parametresi.`, {
      [field]: '1 veya daha büyük bir tam sayı olmalıdır.'
    })
  }
  if (max !== undefined && parsed > max) {
    throw new HttpError(400, 'INVALID_QUERY_PARAM', `Geçersiz '${field}' parametresi.`, {
      [field]: `En fazla ${max} olabilir.`
    })
  }
  return parsed
}

function parseNonNegativeNumber(raw: string | undefined, field: string): number | undefined {
  if (raw === undefined) return undefined
  const parsed = Number(raw)
  if (!Number.isFinite(parsed) || parsed < 0) {
    throw new HttpError(400, 'INVALID_QUERY_PARAM', `Geçersiz '${field}' parametresi.`, {
      [field]: '0 veya daha büyük geçerli bir sayı olmalıdır.'
    })
  }
  return parsed
}

function parseOptionalBoolean(raw: string | undefined, field: string): boolean | undefined {
  if (raw === undefined) return undefined
  if (raw === 'true' || raw === '1') return true
  if (raw === 'false' || raw === '0') return false
  throw new HttpError(400, 'INVALID_QUERY_PARAM', `Geçersiz '${field}' parametresi.`, {
    [field]: 'true veya false olmalıdır.'
  })
}

export function parseProductQuery(query: Record<string, unknown>): ProductQueryParams {
  const page = parsePositiveInt(getSingleString(query.page), 'page', 1)
  const limit = parsePositiveInt(getSingleString(query.limit), 'limit', 12, 50)
  const minPrice = parseNonNegativeNumber(getSingleString(query.minPrice), 'minPrice')
  const maxPrice = parseNonNegativeNumber(getSingleString(query.maxPrice), 'maxPrice')
  const inStock = parseOptionalBoolean(getSingleString(query.inStock), 'inStock')

  const facets = readSelection(query)
  for (const [key, valid] of Object.entries(VALID_FACET_VALUES)) {
    for (const value of facets[key as keyof typeof VALID_FACET_VALUES] ?? []) {
      parseEnum<string>(value, key, valid)
    }
  }
  for (const value of facets.longevity ?? []) parsePositiveInt(value, 'longevity', 1, 5)
  for (const value of facets.volume ?? []) parsePositiveInt(value, 'volume', 1)

  if (minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice) {
    throw new HttpError(400, 'INVALID_PRICE_RANGE', 'Minimum fiyat maksimum fiyattan büyük olamaz.', {
      minPrice: 'minPrice <= maxPrice olmalıdır.'
    })
  }

  const rawSort = getSingleString(query.sort)
  let sort: ProductSortOption = 'featured'
  if (rawSort !== undefined) {
    if (!VALID_SORT_OPTIONS.includes(rawSort as ProductSortOption)) {
      throw new HttpError(400, 'INVALID_SORT_OPTION', `Geçersiz sıralama seçeneği: '${rawSort}'.`, {
        sort: `Geçerli değerler: ${VALID_SORT_OPTIONS.join(', ')}`
      })
    }
    sort = rawSort as ProductSortOption
  }

  return {
    page,
    limit,
    category: getSingleString(query.category),
    brand: getSingleString(query.brand),
    inCollection: getSingleString(query.inCollection),
    collectionKind: parseEnum(getSingleString(query.collectionKind), 'collectionKind', ['all', 'creation'] as const),
    minPrice,
    maxPrice,
    inStock,
    facets,
    q: getSingleString(query.q),
    sort
  }
}
