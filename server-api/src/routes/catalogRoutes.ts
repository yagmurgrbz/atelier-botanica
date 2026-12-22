import { Router } from 'express'
import {
  getAllBanners,
  getAllBrands,
  getAllCampaigns,
  getAllCategories,
  getAllCollections,
  getAllStores,
  getBrandBySlug,
  getCategoryBySlug,
  getCategoryTree,
  getCollectionBySlug,
  getFeaturedProducts,
  getProductByIdOrSlug,
  getRelatedProducts,
  getSearchSuggestions,
  queryProducts
} from '../services/catalogService'
import type { CollectionKind } from '../../../types'
import { HttpError, sendPaginated, sendSuccess } from '../utils/httpError'
import { parseProductQuery } from '../utils/queryParser'

export const catalogRouter = Router()

// Servis sağlık kontrolü (asgari 12 katalog ucu hesabına dahil değildir)
catalogRouter.get('/health', (_req, res) => {
  sendSuccess(res, { status: 'ok', service: 'atelier-rebul-catalog-api' })
})

// 1. Ürün listesi (filtreleme, sıralama, sayfalama)
catalogRouter.get('/products', (req, res, next) => {
  try {
    const params = parseProductQuery(req.query as Record<string, unknown>)
    const { items, meta } = queryProducts(params)
    sendPaginated(res, items, meta)
  } catch (err) {
    next(err)
  }
})

// 2. Öne çıkan ürünler
catalogRouter.get('/products/featured', (_req, res) => {
  sendSuccess(res, getFeaturedProducts(8))
})

// 3. Ürün detay (ID veya slug)
catalogRouter.get('/products/:id', (req, res, next) => {
  try {
    const id = req.params.id ?? ''
    sendSuccess(res, getProductByIdOrSlug(id))
  } catch (err) {
    next(err)
  }
})

// 4. Benzer ürünler
catalogRouter.get('/products/:id/related', (req, res, next) => {
  try {
    const id = req.params.id ?? ''
    sendSuccess(res, getRelatedProducts(id, 4))
  } catch (err) {
    next(err)
  }
})

// 5. Tüm kategoriler (düz liste)
catalogRouter.get('/categories', (_req, res) => {
  sendSuccess(res, getAllCategories())
})

// 5b. Kategori ağacı (ana kategori + alt kategoriler)
catalogRouter.get('/categories/tree', (_req, res) => {
  sendSuccess(res, getCategoryTree())
})

// 6. Kategori detay ve ürünleri
catalogRouter.get('/categories/:slug', (req, res, next) => {
  try {
    const slug = req.params.slug ?? ''
    sendSuccess(res, getCategoryBySlug(slug))
  } catch (err) {
    next(err)
  }
})

// 7. Tüm markalar
catalogRouter.get('/brands', (_req, res) => {
  sendSuccess(res, getAllBrands())
})

// 8. Marka detay ve ürünleri
catalogRouter.get('/brands/:slug', (req, res, next) => {
  try {
    const slug = req.params.slug ?? ''
    sendSuccess(res, getBrandBySlug(slug))
  } catch (err) {
    next(err)
  }
})

// 9. Tüm koleksiyonlar (isteğe bağlı ?kind=signature|collection|creation filtresi)
catalogRouter.get('/collections', (req, res, next) => {
  try {
    const rawKind = typeof req.query.kind === 'string' ? req.query.kind.trim() : undefined
    const validKinds: readonly CollectionKind[] = ['signature', 'collection', 'creation']
    if (rawKind && !validKinds.includes(rawKind as CollectionKind)) {
      throw new HttpError(400, 'INVALID_QUERY_PARAM', `Geçersiz koleksiyon türü: '${rawKind}'.`, {
        kind: `Geçerli değerler: ${validKinds.join(', ')}`
      })
    }
    sendSuccess(res, getAllCollections(rawKind as CollectionKind | undefined))
  } catch (err) {
    next(err)
  }
})

// 10. Koleksiyon detay ve ürünleri
catalogRouter.get('/collections/:slug', (req, res, next) => {
  try {
    const slug = req.params.slug ?? ''
    sendSuccess(res, getCollectionBySlug(slug))
  } catch (err) {
    next(err)
  }
})

// 11. Kampanyalar
catalogRouter.get('/campaigns', (_req, res) => {
  sendSuccess(res, getAllCampaigns())
})

// 12. Bannerlar
catalogRouter.get('/banners', (_req, res) => {
  sendSuccess(res, getAllBanners())
})

// 13. Mağazalar
catalogRouter.get('/stores', (_req, res) => {
  sendSuccess(res, getAllStores())
})

// 14. Arama (Türkçe karakter duyarlı, filtreleme, sıralama, sayfalama)
catalogRouter.get('/search', (req, res, next) => {
  try {
    const params = parseProductQuery(req.query as Record<string, unknown>)
    if (!params.q) {
      throw new HttpError(400, 'MISSING_SEARCH_QUERY', "Arama sorgusu ('q') boş olamaz.", {
        q: 'En az 1 karakterlik arama metni giriniz.'
      })
    }
    const { items, meta } = queryProducts(params)
    sendPaginated(res, items, meta)
  } catch (err) {
    next(err)
  }
})

// 15. Arama önerileri
catalogRouter.get('/search/suggestions', (req, res) => {
  const q = typeof req.query.q === 'string' ? req.query.q : ''
  sendSuccess(res, getSearchSuggestions(q))
})
