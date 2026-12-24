import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { createSSRApp, nextTick } from 'vue'
import { renderToString } from 'vue/server-renderer'
import type { Product, Review } from '../types'
import { formatTurkishDate } from '../utils/dateFormat'
import AppImage from '../components/atoms/AppImage.vue'
import AppIcon from '../components/atoms/AppIcon.vue'
import ProductCard from '../components/organisms/ProductCard.vue'
import ProductDetailGallery from '../components/organisms/ProductDetailGallery.vue'
import ProductDetailInfo from '../components/organisms/ProductDetailInfo.vue'
import FindInStoreModal from '../components/organisms/FindInStoreModal.vue'
import MobileMenuDrawer from '../components/organisms/MobileMenuDrawer.vue'
import FilterSidebar from '../components/organisms/FilterSidebar.vue'
import AddressModal from '../components/organisms/AddressModal.vue'
import GuestCheckoutForm from '../components/organisms/GuestCheckoutForm.vue'
import OrderConfirmationCard from '../components/organisms/OrderConfirmationCard.vue'
import AppHeader from '../components/organisms/AppHeader.vue'
import ProductReviews from '../components/organisms/ProductReviews.vue'

describe('UI & Review Regressions', () => {
  it('formats ISO timestamps into Turkish long date format', () => {
    expect(formatTurkishDate('2026-12-22T16:49:02.430Z')).toBe('22 Aralık 2026')
    expect(formatTurkishDate('12 Aralık 2026')).toBe('12 Aralık 2026')
  })

  it('marks AppImage as loaded when img.complete and naturalWidth > 0 on mount', async () => {
    const wrapper = mount(AppImage, {
      props: {
        src: '/images/products/perfume-1.jpg',
        alt: 'Mandarin Kadife Doku Eau de Parfum'
      }
    })

    const img = wrapper.find('img').element as HTMLImageElement
    Object.defineProperty(img, 'complete', { value: true, configurable: true })
    Object.defineProperty(img, 'naturalWidth', { value: 600, configurable: true })

    await img.dispatchEvent(new Event('load'))
    await nextTick()

    expect(wrapper.find('img').classes()).toContain('is-loaded')
    expect(wrapper.find('.app-image__placeholder').exists()).toBe(false)
  })

  it('renders AppIcon heart without fill attribute when not filled and with fill when filled', () => {
    const emptyHeart = mount(AppIcon, { props: { name: 'heart' } })
    expect(emptyHeart.find('path').attributes('fill')).toBeUndefined()

    const filledHeart = mount(AppIcon, { props: { name: 'heart-filled' } })
    expect(filledHeart.find('path').attributes('fill')).toBe('currentColor')
  })

  it('renders merged demo and Firebase reviews with Turkish dates and demo badge', () => {
    const reviews: Review[] = [
      {
        id: 'fb-1',
        productId: 'prod-008',
        userId: 'u-1',
        userName: 'Yağmur G.',
        rating: 5,
        comment: 'Harika bir koku.',
        createdAt: '2026-12-22T16:49:02.430Z',
        isDemo: false
      },
      {
        id: 'demo-1',
        productId: 'prod-008',
        userId: 'demo-1',
        userName: 'Selin K.',
        rating: 4,
        comment: 'Kalıcı ve zarif.',
        createdAt: '2026-12-12T10:00:00.000Z',
        isDemo: true
      }
    ]

    const wrapper = mount(ProductReviews, {
      props: {
        rating: 4.5,
        reviewCount: 2,
        reviews,
        canReview: false
      }
    })

    expect(wrapper.text()).toContain('22 Aralık 2026')
    expect(wrapper.text()).toContain('12 Aralık 2026')
    expect(wrapper.text()).toContain('Demo')
    expect(wrapper.text()).toContain('2 değerlendirme')
  })

  it('renders ProductCard favorite icon consistently on SSR and updates after mount', async () => {
    const product: Product = {
      id: 'prod-001',
      slug: 'istanbul-edp',
      title: 'İstanbul EDP',
      subtitle: 'Test',
      description: 'Test',
      categorySlug: 'parfum',
      brandSlug: 'atelier-botanica',
      collectionSlug: 'istanbul',
      scentFamily: 'Oryantal',
      scentNotes: { top: ['Bergamot'], heart: ['Tarçın'], base: ['Amber'] },
      variants: [{ id: 'v-1', label: '50 ml', volumeMl: 50, price: 1200, sku: 'S1', inStock: true }],
      images: ['/images/products/perfume-1.jpg'],
      rating: 4.5,
      reviewCount: 2,
      isFeatured: true,
      isNew: false,
      createdAt: '2026-01-01T00:00:00.000Z'
    }

    const ssrHtml = await renderToString(
      createSSRApp(ProductCard, { product, isFavorite: true })
    )
    expect(ssrHtml).not.toContain('fill="currentColor"')

    const wrapper = mount(ProductCard, {
      props: { product, isFavorite: true },
      global: {
        stubs: {
          NuxtLink: { template: '<a><slot /></a>' }
        }
      }
    })
    await nextTick()
    expect(wrapper.find('path[fill="currentColor"]').exists()).toBe(true)
  })

  it('does not block firebase authReady on app:mounted hook', () => {
    const pluginSource = readFileSync(
      resolve(__dirname, '..', 'plugins', 'firebase.client.ts'),
      'utf-8'
    )
    expect(pluginSource).not.toContain('appMountedPromise')
    expect(pluginSource).toContain('authStore.markAuthReady')
  })

  it('guards dynamic route params against clearing to empty string on route teardown and handles empty gallery images', () => {
    const productPageSource = readFileSync(
      resolve(__dirname, '..', 'pages', 'product', '[id].vue'),
      'utf-8'
    )
    expect(productPageSource).not.toContain('computed(() => String(route.params.id')
    expect(productPageSource).toContain("typeof nextId === 'string' && nextId.trim().length > 0")

    const gallery = mount(ProductDetailGallery, {
      props: {
        images: [],
        title: 'Boş Galeri Testi'
      }
    })
    expect(gallery.find('img').attributes('src')).toBe('/images/placeholders/product-1.svg')
  })

  it('opens and closes desktop mega menus on hover, escape and navigation click', async () => {
    ;(globalThis as Record<string, unknown>).useRuntimeConfig = () => ({
      public: { apiBaseUrl: 'http://localhost:3001/api' }
    })

    const wrapper = mount(AppHeader, {
      global: {
        stubs: {
          NuxtLink: {
            props: ['to'],
            template: '<a :href="to"><slot /></a>'
          },
          ClientOnly: {
            template: '<slot />'
          }
        }
      }
    })

    const navItems = wrapper.findAll('.site-header__nav-item')
    expect(navItems.length).toBe(9)

    // Hovering "Ev Dekorasyonu" opens its mega menu
    const evItem = navItems.find((n) => n.text().includes('Ev Dekorasyonu'))
    expect(evItem).toBeDefined()
    await evItem!.trigger('mouseenter')
    expect(wrapper.find('.mega-panel').attributes('aria-label')).toContain('Ev Dekorasyonu')

    // Pressing Escape closes the mega menu
    await wrapper.find('.mega-panel').trigger('keydown.escape')
    expect(wrapper.find('.mega-panel').exists()).toBe(false)

    // Focusin on "Banyo ve Vücut" opens its mega menu; clicking a link closes it
    const banyoItem = navItems.find((n) => n.text().includes('Banyo ve Vücut'))
    await banyoItem!.trigger('focusin')
    expect(wrapper.find('.mega-panel').attributes('aria-label')).toContain('Banyo ve Vücut')
    await wrapper.find('.mega-panel__link').trigger('click')
    expect(wrapper.find('.mega-panel').exists()).toBe(false)

    // Mouseleave from header closes any open mega menu
    await evItem!.trigger('mouseenter')
    expect(wrapper.find('.mega-panel').exists()).toBe(true)
    await wrapper.find('header.site-header').trigger('mouseleave')
    expect(wrapper.find('.mega-panel').exists()).toBe(false)
  })

  it('expands MobileMenuDrawer accordions, emits FilterSidebar advanced filters, and handles PDP accordions + FindInStoreModal', async () => {
    const mobile = mount(MobileMenuDrawer, {
      props: { isOpen: true },
      global: {
        stubs: {
          Teleport: true,
          NuxtLink: { props: ['to'], template: '<a :href="to"><slot /></a>' }
        }
      }
    })
    const accordionBtns = mobile.findAll('.mobile-nav__accordion-btn')
    expect(accordionBtns.length).toBe(8)
    await accordionBtns[0]!.trigger('click')
    expect(mobile.find('.mobile-nav__panel').exists()).toBe(true)

    const sidebar = mount(FilterSidebar, {
      props: {
        categories: [{ label: 'Parfüm', value: 'parfum' }],
        collections: [{ label: 'İstanbul', value: 'istanbul' }],
        scentFamilies: [{ label: 'Oryantal', value: 'Oryantal' }],
        selectedCategory: '',
        selectedCollection: '',
        selectedScentFamily: '',
        selectedPriceRange: '',
        selectedVolume: '',
        inStockOnly: false
      }
    })
    await sidebar.find('#filter-collection-select').setValue('istanbul')
    expect(sidebar.emitted('update:selectedCollection')?.[0]).toEqual(['istanbul'])
    await sidebar.find('input[type="checkbox"]').setValue(true)
    expect(sidebar.emitted('update:inStockOnly')?.[0]).toEqual([true])

    const pdpProduct = {
      id: 'prod-001',
      slug: 'istanbul-edp',
      title: 'İstanbul EDP',
      subtitle: 'Test',
      description: 'Test açıklama',
      categorySlug: 'parfum',
      brandSlug: 'atelier-botanica',
      collectionSlug: 'istanbul',
      scentFamily: 'Oryantal',
      scentNotes: { top: ['Bergamot'], heart: ['Tarçın'], base: ['Amber'] },
      variants: [
        { id: 'v-1', label: '50 ml', volumeMl: 50, price: 1200, sku: 'S1', inStock: true }
      ],
      images: ['/images/products/perfume-1.jpg'],
      rating: 4.5,
      reviewCount: 2,
      isFeatured: true,
      isNew: false,
      createdAt: '2026-01-01T00:00:00.000Z'
    }

    const pdp = mount(ProductDetailInfo, {
      props: { product: pdpProduct }
    })
    expect(pdp.find('.pd-info__performance').exists()).toBe(true)
    const accTriggers = pdp.findAll('.pd-info__acc-trigger')
    expect(accTriggers.length).toBe(4)
    await accTriggers[1]!.trigger('click')
    expect(pdp.text()).toContain('Alcohol Denat.')
    await pdp.find('.pd-info__store-btn').trigger('click')
    expect(pdp.emitted('openFindInStore')?.length).toBe(1)

    const storeModal = mount(FindInStoreModal, {
      props: {
        isOpen: true,
        productTitle: 'İstanbul EDP',
        variantLabel: '50 ml',
        stores: [
          {
            id: 's1',
            slug: 'nisantasi',
            name: 'Nişantaşı Flagship',
            city: 'İstanbul',
            district: 'Şişli',
            address: 'Abdi İpekçi Cad. No: 12',
            phone: '0212 000 00 00',
            workingHours: '10:00 - 22:00',
            isFlagship: true
          },
          {
            id: 's2',
            slug: 'ankara',
            name: 'Ankara Mağaza',
            city: 'Ankara',
            district: 'Çankaya',
            address: 'Tunalı Hilmi Cad. No: 5',
            phone: '0312 000 00 00',
            workingHours: '10:00 - 22:00',
            isFlagship: false
          }
        ]
      },
      global: { stubs: { Teleport: true } }
    })
    expect(storeModal.findAll('.store-modal__item').length).toBe(2)
    await storeModal.find('input[type="search"]').setValue('Ankara')
    expect(storeModal.findAll('.store-modal__item').length).toBe(1)
  })

  it('validates AddressModal phone/postalCode, supports edit mode, GuestCheckoutForm, and OrderConfirmationCard', async () => {
    const addrModal = mount(AddressModal, {
      props: {
        isOpen: true,
        initialAddress: {
          id: 'addr-1',
          userId: 'u-1',
          title: 'Ev',
          fullName: 'Ayşe Yılmaz',
          phone: '',
          city: 'İstanbul',
          district: 'Şişli',
          addressLine: 'Abdi İpekçi Cad. No: 10 D: 4',
          postalCode: '',
          isDefault: true
        }
      },
      global: { stubs: { Teleport: true } }
    })

    // Submitting without phone shows Turkish validation error
    await addrModal.find('form').trigger('submit.prevent')
    expect(addrModal.text()).toContain('Geçerli bir telefon numarası girin')

    await addrModal.find('#addr-phone').setValue('05321234567')
    await addrModal.find('#addr-postal').setValue('34367')
    await addrModal.find('form').trigger('submit.prevent')
    expect(addrModal.emitted('save')?.[0]?.[0]).toMatchObject({
      title: 'Ev',
      phone: '05321234567',
      postalCode: '34367'
    })

    const guestForm = mount(GuestCheckoutForm)
    await guestForm.find('#guest-email').setValue('misafir@ornek.com')
    await guestForm.find('#guest-phone').setValue('05321234567')
    await guestForm.find('#guest-name').setValue('Mehmet Demir')
    await guestForm.find('#guest-city').setValue('İstanbul')
    await guestForm.find('#guest-district').setValue('Beşiktaş')
    await guestForm.find('#guest-postal').setValue('34353')
    await guestForm.find('#guest-address').setValue('Barbaros Bulvarı No: 22 Daire 5')
    await guestForm.find('input[type="checkbox"]').setValue(true)
    await guestForm.find('form').trigger('submit.prevent')
    expect(guestForm.emitted('submit')?.[0]?.[0]).toMatchObject({
      email: 'misafir@ornek.com',
      phone: '05321234567'
    })

    const confirmCard = mount(OrderConfirmationCard, {
      props: {
        order: {
          id: 'GST-123456-ABC',
          isGuest: true,
          guestEmail: 'misafir@ornek.com',
          guestPhone: '05321234567',
          shippingAddress: {
            fullName: 'Mehmet Demir',
            phone: '05321234567',
            city: 'İstanbul',
            district: 'Beşiktaş',
            postalCode: '34353',
            addressLine: 'Barbaros Bulvarı No: 22 Daire 5'
          },
          items: [
            {
              productId: 'prod-001',
              variantId: 'prod-001-v1',
              title: 'İstanbul EDP',
              variantLabel: '50 ml',
              price: 1650,
              quantity: 1,
              image: '/images/products/perfume-1.jpg',
              slug: 'istanbul-parfum-1'
            }
          ],
          couponCode: 'BOTANICA10',
          discountAmount: 165,
          giftWrap: true,
          giftWrapCost: 49.9,
          giftNote: 'İyi günlerde kullanın',
          shippingMethod: 'standard',
          subtotal: 1650,
          shippingCost: 89.9,
          total: 1624.8,
          status: 'confirmed',
          createdAt: '2026-12-22T19:00:00.000Z'
        }
      },
      global: {
        stubs: {
          NuxtLink: { props: ['to'], template: '<a :href="to"><slot /></a>' }
        }
      }
    })
    expect(confirmCard.text()).toContain('Misafir Sipariş Onayı')
    expect(confirmCard.text()).toContain('BOTANICA10')
    expect(confirmCard.text()).toContain('İyi günlerde kullanın')
  })
})
