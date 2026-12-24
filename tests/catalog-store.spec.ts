import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useCatalogStore } from '../stores/catalog'
import type { Category } from '../types'

const categories = [
  { id: 'c1', slug: 'parfum', name: 'Parfüm' },
  { id: 'c2', slug: 'kadin', name: 'Kadın', parentSlug: 'parfum' },
  { id: 'c3', slug: 'erkek', name: 'Erkek', parentSlug: 'parfum' }
] as Category[]

const fetchMock = vi.fn()

describe('catalog store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    fetchMock.mockReset()
    Object.assign(globalThis, {
      $fetch: fetchMock,
      useRuntimeConfig: () => ({ public: { apiBaseUrl: 'http://api.test/api' } })
    })
  })

  it('aynı listeyi eşzamanlı ve sonraki çağrılarda bir kez ister', async () => {
    fetchMock.mockResolvedValue({ success: true, data: categories })
    const catalog = useCatalogStore()

    await Promise.all([catalog.loadCategories(), catalog.loadCategories()])
    await catalog.loadCategories()

    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(fetchMock).toHaveBeenCalledWith('http://api.test/api/categories')
    expect(catalog.categories).toHaveLength(3)
    expect(catalog.categoriesLoaded).toBe(true)
  })

  it('başarısız isteği önbelleğe almaz; yeniden deneme veriyi getirir', async () => {
    fetchMock.mockRejectedValueOnce(new Error('kapalı'))
    fetchMock.mockResolvedValue({ success: true, data: categories })
    const catalog = useCatalogStore()

    await expect(catalog.loadCategories()).rejects.toThrow('kapalı')
    expect(catalog.categoriesLoaded).toBe(false)

    await catalog.loadCategories()
    expect(catalog.categories).toHaveLength(3)
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('kategori seçimini alt kategorilerden, yoksa kardeşlerden kurar', async () => {
    fetchMock.mockResolvedValue({ success: true, data: categories })
    const catalog = useCatalogStore()
    await catalog.loadCategories()

    expect(catalog.relatedCategories('parfum').map((c) => c.slug)).toEqual(['kadin', 'erkek'])
    expect(catalog.relatedCategories('erkek').map((c) => c.slug)).toEqual(['kadin', 'erkek'])
    expect(catalog.categoryBySlug('kadin')?.name).toBe('Kadın')
    expect(catalog.categoryBySlug('yok')).toBeNull()
  })

  it('her Pinia örneği (SSR isteği) kendi durumunu tutar', async () => {
    fetchMock.mockResolvedValue({ success: true, data: categories })
    await useCatalogStore().loadCategories()

    setActivePinia(createPinia())
    expect(useCatalogStore().categories).toHaveLength(0)
  })
})
