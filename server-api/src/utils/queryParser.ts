import type {
  ProductConcentration,
  ProductGender,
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

const VALID_GENDERS: readonly ProductGender[] = ['kadin', 'erkek', 'unisex']
const VALID_CONCENTRATIONS: readonly ProductConcentration[] = ['extrait', 'edp', 'kolonya']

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
  const rawVolume = getSingleString(query.volume)
  const volume = rawVolume !== undefined ? parsePositiveInt(rawVolume, 'volume', 1) : undefined
  const inStock = parseOptionalBoolean(getSingleString(query.inStock), 'inStock')

  const gender = parseEnum(getSingleString(query.gender), 'gender', VALID_GENDERS)
  const concentration = parseEnum(getSingleString(query.concentration), 'concentration', VALID_CONCENTRATIONS)
  const rawLongevity = getSingleString(query.longevity)
  const longevity = rawLongevity !== undefined ? parsePositiveInt(rawLongevity, 'longevity', 1, 5) : undefined
  const isNew = parseOptionalBoolean(getSingleString(query.isNew), 'isNew')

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
    collection: getSingleString(query.collection),
    collectionKind: parseEnum(getSingleString(query.collectionKind), 'collectionKind', ['all', 'creation'] as const),
    scentFamily: getSingleString(query.scentFamily),
    minPrice,
    maxPrice,
    volume,
    inStock,
    gender,
    concentration,
    longevity,
    isNew,
    q: getSingleString(query.q),
    sort
  }
}
