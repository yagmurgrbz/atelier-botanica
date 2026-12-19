import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import fs from 'node:fs'
import path from 'node:path'

import AppButton from '../components/atoms/AppButton.vue'
import AppInput from '../components/atoms/AppInput.vue'
import AppPrice from '../components/atoms/AppPrice.vue'
import AppBadge from '../components/atoms/AppBadge.vue'
import AppCheckbox from '../components/atoms/AppCheckbox.vue'
import AppImage from '../components/atoms/AppImage.vue'
import QuantitySelector from '../components/molecules/QuantitySelector.vue'
import ProductPrice from '../components/molecules/ProductPrice.vue'
import VariantSelector from '../components/molecules/VariantSelector.vue'
import SearchBar from '../components/molecules/SearchBar.vue'
import NewsletterForm from '../components/molecules/NewsletterForm.vue'

describe('Atomic Design Layer Compliance', () => {
  it('ensures atoms and molecules do not import stores, APIs or upper layers', () => {
    const atomDir = path.resolve('components/atoms')
    const moleculeDir = path.resolve('components/molecules')

    const atomFiles = fs.readdirSync(atomDir).filter((f) => f.endsWith('.vue'))
    const moleculeFiles = fs.readdirSync(moleculeDir).filter((f) => f.endsWith('.vue'))

    expect(atomFiles.length).toBeGreaterThanOrEqual(15)
    expect(moleculeFiles.length).toBeGreaterThanOrEqual(12)

    for (const file of atomFiles) {
      const content = fs.readFileSync(path.join(atomDir, file), 'utf8')
      expect(content).toContain('<script setup lang="ts">')
      expect(content).not.toMatch(/stores\/|useFetch|useAsyncData|\$fetch|molecules\/|organisms\//)
    }

    for (const file of moleculeFiles) {
      const content = fs.readFileSync(path.join(moleculeDir, file), 'utf8')
      expect(content).toContain('<script setup lang="ts">')
      expect(content).not.toMatch(/stores\/|useFetch|useAsyncData|\$fetch|organisms\//)
    }
  })
})

describe('Atom Components', () => {
  it('AppButton emits click and respects disabled/loading state', async () => {
    const wrapper = mount(AppButton, {
      props: { variant: 'dark', loading: false },
      slots: { default: 'Sepete Ekle' }
    })
    expect(wrapper.text()).toContain('Sepete Ekle')
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toHaveLength(1)

    const disabledWrapper = mount(AppButton, {
      props: { disabled: true },
      slots: { default: 'Pasif' }
    })
    expect(disabledWrapper.attributes('disabled')).toBeDefined()
  })

  it('AppInput updates modelValue on input', async () => {
    const wrapper = mount(AppInput, {
      props: { modelValue: '', placeholder: 'Ara' }
    })
    await wrapper.find('input').setValue('Istanbul')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['Istanbul'])
  })

  it('AppPrice formats Turkish Lira and shows compareAtPrice when higher', () => {
    const wrapper = mount(AppPrice, {
      props: { amount: 1850, compareAtPrice: 2200 }
    })
    expect(wrapper.text()).toContain('1.850 TL')
    expect(wrapper.find('.app-price__old').text()).toContain('2.200 TL')
  })

  it('AppBadge and AppCheckbox render and toggle properly', async () => {
    const badge = mount(AppBadge, {
      props: { variant: 'delivery' },
      slots: { default: 'Aynı Gün Kargo' }
    })
    expect(badge.classes()).toContain('app-badge--delivery')

    const checkbox = mount(AppCheckbox, {
      props: { modelValue: false, label: 'Onaylıyorum' }
    })
    await checkbox.find('input').setValue(true)
    expect(checkbox.emitted('update:modelValue')?.[0]).toEqual([true])
  })

  it('AppImage falls back to placeholder on error', async () => {
    const wrapper = mount(AppImage, {
      props: { src: '/broken-image.png', alt: 'Test' }
    })
    await wrapper.find('img').trigger('error')
    expect(wrapper.find('img').attributes('src')).toBe('/images/placeholders/product-1.svg')
  })
})

describe('Molecule Components', () => {
  it('QuantitySelector increments and respects min/max bounds', async () => {
    const wrapper = mount(QuantitySelector, {
      props: { modelValue: 1, min: 1, max: 3 }
    })
    const buttons = wrapper.findAll('button')
    expect(buttons[0]?.attributes('disabled')).toBeDefined()
    await buttons[1]?.trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([2])
  })

  it('ProductPrice calculates discount percentage badge', () => {
    const wrapper = mount(ProductPrice, {
      props: { price: 800, compareAtPrice: 1000 }
    })
    expect(wrapper.text()).toContain('-%20')
  })

  it('VariantSelector emits selected variant id and disables out-of-stock variants', async () => {
    const wrapper = mount(VariantSelector, {
      props: {
        modelValue: 'v1',
        variants: [
          { id: 'v1', label: '50 ml', volumeMl: 50, price: 1200, sku: 'S1', inStock: true },
          { id: 'v2', label: '100 ml', volumeMl: 100, price: 1800, sku: 'S2', inStock: false }
        ]
      }
    })
    const buttons = wrapper.findAll('button')
    expect(buttons[1]?.attributes('disabled')).toBeDefined()
    await buttons[0]?.trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['v1'])
  })

  it('SearchBar submits current query and NewsletterForm validates email', async () => {
    const search = mount(SearchBar, { props: { modelValue: 'kolonya' } })
    await search.find('form').trigger('submit.prevent')
    expect(search.emitted('submit')?.[0]).toEqual(['kolonya'])

    const newsletter = mount(NewsletterForm)
    await newsletter.find('input').setValue('gecersiz')
    await newsletter.find('form').trigger('submit.prevent')
    expect(newsletter.find('[role="alert"]').exists()).toBe(true)

    await newsletter.find('input').setValue('test@example.com')
    await newsletter.find('form').trigger('submit.prevent')
    expect(newsletter.emitted('subscribe')?.[0]).toEqual(['test@example.com'])
  })
})
