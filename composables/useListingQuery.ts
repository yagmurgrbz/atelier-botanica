import { computed } from 'vue'
import { useRouter } from 'vue-router'
import type { LocationQueryRaw } from 'vue-router'
import type { FacetKey, ProductSortOption } from '~/types'
import { FACET_KEYS, readPage, readSelection, readSort, selectionQuery, toggleValue } from '~/utils/listingQuery'

/** Filtre, sıralama ve sayfa numarası adres çubuğunda tutulur. */
export function useListingQuery() {
  // Nuxt'ın useRoute'u (otomatik içe aktarılır) adresi sayfaya sabitler; ayrılan sayfa yeni adrese istek atmaz.
  const route = useRoute()
  const router = useRouter()

  const selection = computed(() => readSelection(route.query))
  const sort = computed(() => readSort(route.query.sort))
  const page = computed(() => readPage(route.query.page))
  const inStock = computed(() => route.query.inStock === 'true')

  /** API isteğine eklenecek parametreler. */
  const apiQuery = computed(() => ({
    ...selectionQuery(selection.value),
    inStock: inStock.value ? 'true' : undefined,
    sort: sort.value,
    page: page.value,
    limit: 21
  }))

  const queryKey = computed(() => JSON.stringify(apiQuery.value))

  function replace(patch: LocationQueryRaw): void {
    const next: LocationQueryRaw = { ...route.query, page: undefined, ...patch }
    router.replace({ path: route.path, query: next })
  }

  function toggle(key: FacetKey, value: string): void {
    replace({ [key]: toggleValue(selection.value[key], value).join(',') || undefined })
  }

  function reset(): void {
    replace(Object.fromEntries([...FACET_KEYS, 'inStock'].map((key) => [key, undefined])))
  }

  function setSort(value: ProductSortOption): void {
    replace({ sort: value === 'featured' ? undefined : value })
  }

  function setPage(value: number): void {
    replace({ page: value > 1 ? String(value) : undefined })
  }

  return { selection, sort, page, apiQuery, queryKey, toggle, reset, setSort, setPage }
}
