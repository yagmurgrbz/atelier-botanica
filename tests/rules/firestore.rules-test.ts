import { execSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  type RulesTestEnvironment
} from '@firebase/rules-unit-testing'
import { collection, deleteDoc, doc, getDoc, getDocs, query, setDoc, updateDoc, where } from 'firebase/firestore'
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import type { Order, OrderExtras } from '../../types'
import { writeOrderWithExtras } from '../../utils/orderExtras'

/** Paket 1'den (6977d73) hemen önceki kurallar. */
const currentRules = readFileSync(resolve(__dirname, '..', '..', 'firestore.rules'), 'utf-8')
const previousRules = execSync('git show 6977d73~1:firestore.rules', { encoding: 'utf-8' })

const ALICE = 'alice'
const MALLORY = 'mallory'
const NOW = '2026-12-23T10:00:00.000Z'

const order = (id: string, userId = ALICE): Order => ({
  id,
  userId,
  items: [
    { productId: 'prod-001', variantId: 'prod-001-v1', title: 'Ürün', variantLabel: '125 ml', price: 1000, quantity: 1, image: '/x.jpg', slug: 'urun' }
  ],
  shippingAddressId: 'addr-1',
  shippingMethod: 'standard',
  subtotal: 1000,
  shippingCost: 50,
  total: 1050,
  status: 'confirmed',
  createdAt: NOW
})

const extras: OrderExtras = {
  couponCode: 'BOTANICA10',
  discountAmount: 100,
  giftWrap: true,
  giftWrapCost: 50,
  giftNote: 'İyi ki varsın'
}

const profile = { uid: ALICE, email: 'alice@example.test', displayName: 'Alice', createdAt: NOW }
const cart = { userId: ALICE, items: [], updatedAt: NOW }
const favorites = { userId: ALICE, productIds: ['prod-001'], updatedAt: NOW }
const address = {
  id: 'addr-1', userId: ALICE, title: 'Ev', fullName: 'Alice Test', phone: '05000000000', city: 'İstanbul',
  district: 'Kadıköy', addressLine: 'Deneme Sokak No 1', postalCode: '34000', isDefault: true
}
const review = { id: 'rev-1', productId: 'prod-001', userId: ALICE, userName: 'Alice', rating: 5, comment: 'Çok güzel koku', createdAt: NOW }

describe.each([
  { label: 'güncel kurallar', projectId: 'demo-rules-current', rules: currentRules, allowsExtras: true },
  { label: 'Paket 1 öncesi kurallar', projectId: 'demo-rules-previous', rules: previousRules, allowsExtras: false }
])('$label', ({ projectId, rules, allowsExtras }) => {
  let env: RulesTestEnvironment

  const as = (uid: string) => env.authenticatedContext(uid).firestore()
  const anon = () => env.unauthenticatedContext().firestore()
  const seed = (path: string, data: object) =>
    env.withSecurityRulesDisabled(async (context) => {
      await setDoc(doc(context.firestore(), path), data)
    })
  const create = (data: object, uid = ALICE) => setDoc(doc(as(uid), 'orders/o1'), data)

  beforeAll(async () => {
    env = await initializeTestEnvironment({ projectId, firestore: { rules } })
  })
  beforeEach(async () => {
    await env.clearFirestore()
  })
  afterAll(async () => {
    await env.cleanup()
  })

  describe('sipariş sahipliği', () => {
    it('kullanıcı kendi siparişini oluşturur, okur ve listeler', async () => {
      await assertSucceeds(create(order('o1')))
      await assertSucceeds(getDoc(doc(as(ALICE), 'orders/o1')))
      const own = await assertSucceeds(getDocs(query(collection(as(ALICE), 'orders'), where('userId', '==', ALICE))))
      expect(own.size).toBe(1)
    })

    it('başka kullanıcı okuyamaz, listeleyemez, değiştiremez, silemez, üzerine yazamaz', async () => {
      await seed('orders/o1', order('o1'))
      const db = as(MALLORY)
      await assertFails(getDoc(doc(db, 'orders/o1')))
      await assertFails(getDocs(query(collection(db, 'orders'), where('userId', '==', ALICE))))
      await assertFails(getDocs(collection(db, 'orders')))
      await assertFails(updateDoc(doc(db, 'orders/o1'), { total: 1 }))
      await assertFails(deleteDoc(doc(db, 'orders/o1')))
      await assertFails(setDoc(doc(db, 'orders/o1'), order('o1', MALLORY)))
    })

    it('sahibi de siparişi değiştiremez veya silemez', async () => {
      await seed('orders/o1', order('o1'))
      await assertFails(updateDoc(doc(as(ALICE), 'orders/o1'), { total: 1 }))
      await assertFails(updateDoc(doc(as(ALICE), 'orders/o1'), { discountAmount: 999 }))
      await assertFails(deleteDoc(doc(as(ALICE), 'orders/o1')))
    })

    it("başka kullanıcının UID'si ile sipariş oluşturulamaz", async () => {
      await assertFails(create(order('o1', ALICE), MALLORY))
      await assertFails(create({ ...order('o1', ALICE), ...extras }, MALLORY))
    })

    it('giriş yapmamış kullanıcı siparişlere erişemez', async () => {
      await seed('orders/o1', order('o1'))
      await assertFails(getDoc(doc(anon(), 'orders/o1')))
      await assertFails(getDocs(collection(anon(), 'orders')))
      await assertFails(setDoc(doc(anon(), 'orders/o2'), order('o2')))
      await assertFails(updateDoc(doc(anon(), 'orders/o1'), { total: 1 }))
      await assertFails(deleteDoc(doc(anon(), 'orders/o1')))
    })
  })

  describe('yeni sipariş alanları', () => {
    it(allowsExtras ? 'geçerli ek alanlar kabul edilir' : 'ek alanlar reddedilir', async () => {
      const attempt = create({ ...order('o1'), ...extras })
      await (allowsExtras ? assertSucceeds(attempt) : assertFails(attempt))
    })

    it.each([
      ['sınır: indirim 0', { discountAmount: 0 }],
      ['sınır: indirim ara toplama eşit', { discountAmount: 1000 }],
      ['sınır: paket ücreti 100', { giftWrapCost: 100 }],
      ['sınır: not 500 karakter', { giftNote: 'a'.repeat(500) }],
      ['sınır: kupon 30 karakter', { couponCode: 'A'.repeat(30) }]
    ])('%s', async (_name, patch) => {
      const attempt = create({ ...order('o1'), ...patch })
      await (allowsExtras ? assertSucceeds(attempt) : assertFails(attempt))
    })

    it.each([
      ['negatif indirim', { discountAmount: -1 }],
      ['ara toplamı aşan indirim', { discountAmount: 1001 }],
      ['negatif paket ücreti', { giftWrapCost: -1 }],
      ['100 üstü paket ücreti', { giftWrapCost: 101 }],
      ['metin paket ücreti', { giftWrapCost: '50' }],
      ['metin indirim', { discountAmount: '10' }],
      ['metin giftWrap', { giftWrap: 'true' }],
      ['sayı kupon', { couponCode: 10 }],
      ['uzun kupon', { couponCode: 'A'.repeat(31) }],
      ['sayı not', { giftNote: 5 }],
      ['uzun not', { giftNote: 'a'.repeat(501) }],
      ['null not', { giftNote: null }],
      ['izinsiz alan', { isAdmin: true }],
      ['metin toplam', { total: '1050' }],
      ['negatif toplam', { total: -1 }],
      ['negatif kargo', { shippingCost: -1 }],
      ['boş ürün listesi', { items: [] }],
      ['liste olmayan ürünler', { items: 'x' }],
      ['bilinmeyen kargo yöntemi', { shippingMethod: 'drone' }],
      ['onaylı olmayan durum', { status: 'delivered' }],
      ['sayı tarih', { createdAt: 1 }]
    ])('%s reddedilir', async (_name, patch) => {
      await assertFails(create({ ...order('o1'), ...patch }))
    })

    it('zorunlu alanı eksik sipariş reddedilir', async () => {
      const { total: _total, ...incomplete } = order('o1')
      await assertFails(create(incomplete))
    })

    it('uygulamanın yazma fonksiyonu siparişi kaydeder', async () => {
      const db = as(ALICE)
      const saved = await writeOrderWithExtras((data) => setDoc(doc(db, 'orders/o1'), data), order('o1'), extras)
      const stored = (await getDoc(doc(db, 'orders/o1'))).data()
      expect(saved.couponCode).toBe(allowsExtras ? 'BOTANICA10' : undefined)
      expect(stored?.couponCode).toBe(allowsExtras ? 'BOTANICA10' : undefined)
      expect(stored?.total).toBe(1050)
    })
  })

  describe('önceki sipariş kayıtları', () => {
    it('eski biçimdeki kayıt sahibi tarafından okunur, başkasına kapalıdır', async () => {
      await seed('orders/eski', order('eski'))
      const snapshot = await assertSucceeds(getDoc(doc(as(ALICE), 'orders/eski')))
      expect(snapshot.data()?.total).toBe(1050)
      await assertFails(getDoc(doc(as(MALLORY), 'orders/eski')))
    })

    it('eski biçimde yeni sipariş hâlâ oluşturulabilir', async () => {
      await assertSucceeds(create(order('o1')))
    })
  })

  describe.each([
    { name: 'profil', path: `users/${ALICE}`, data: profile, change: { displayName: 'Alice B' } },
    { name: 'sepet', path: `carts/${ALICE}`, data: cart, change: { updatedAt: '2026-12-24' } },
    { name: 'favori', path: `favorites/${ALICE}`, data: favorites, change: { productIds: [] } },
    { name: 'adres', path: 'addresses/addr-1', data: address, change: { title: 'İş' } }
  ])('$name izolasyonu', ({ path, data, change }) => {
    it('sahibi oluşturur, okur, günceller ve siler', async () => {
      const ref = doc(as(ALICE), path)
      await assertSucceeds(setDoc(ref, data))
      await assertSucceeds(getDoc(ref))
      await assertSucceeds(updateDoc(ref, change))
      await assertSucceeds(deleteDoc(ref))
    })

    it('başkası ve misafir erişemez', async () => {
      await seed(path, data)
      for (const db of [as(MALLORY), anon()]) {
        await assertFails(getDoc(doc(db, path)))
        await assertFails(updateDoc(doc(db, path), change))
        await assertFails(setDoc(doc(db, path), data))
        await assertFails(deleteDoc(doc(db, path)))
      }
    })

    it('izinsiz alan eklenemez', async () => {
      await assertFails(setDoc(doc(as(ALICE), path), { ...data, role: 'admin' }))
    })
  })

  describe('yorumlar', () => {
    it('herkes okur; yalnızca sahibi yazar, günceller ve siler', async () => {
      await assertSucceeds(setDoc(doc(as(ALICE), 'reviews/rev-1'), review))
      await assertSucceeds(getDoc(doc(anon(), 'reviews/rev-1')))
      await assertFails(updateDoc(doc(as(MALLORY), 'reviews/rev-1'), { comment: 'değiştirildi' }))
      await assertFails(deleteDoc(doc(as(MALLORY), 'reviews/rev-1')))
      await assertFails(updateDoc(doc(anon(), 'reviews/rev-1'), { comment: 'değiştirildi' }))
      await assertSucceeds(updateDoc(doc(as(ALICE), 'reviews/rev-1'), { comment: 'güncel yorum' }))
      await assertSucceeds(deleteDoc(doc(as(ALICE), 'reviews/rev-1')))
    })

    it('başkasının adına veya geçersiz puanla yorum yazılamaz', async () => {
      await assertFails(setDoc(doc(as(MALLORY), 'reviews/rev-1'), review))
      await assertFails(setDoc(doc(as(ALICE), 'reviews/rev-1'), { ...review, rating: 6 }))
      await assertFails(setDoc(doc(anon(), 'reviews/rev-1'), review))
    })
  })

  it('tanımsız koleksiyon kapalıdır', async () => {
    await assertFails(setDoc(doc(as(ALICE), 'admin/x'), { a: 1 }))
    await assertFails(getDoc(doc(as(ALICE), 'admin/x')))
  })
})
