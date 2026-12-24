import { ref } from 'vue'
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  setDoc,
  updateDoc,
  where
} from 'firebase/firestore'
import type { Address, CartItem, Order, OrderExtras, Review, ShippingMethod } from '~/types'
import { useAuthStore } from '~/stores/auth'
import { useCartStore } from '~/stores/cart'
import { useUiStore } from '~/stores/ui'
import { writeOrderWithExtras } from '~/utils/orderExtras'

export interface AddressInput {
  title: string
  fullName: string
  phone: string
  city: string
  district: string
  addressLine: string
  postalCode: string
  isDefault: boolean
}

export function useFirestoreData() {
  const nuxtApp = useNuxtApp()
  const authStore = useAuthStore()
  const cartStore = useCartStore()
  const uiStore = useUiStore()

  const isPlacingOrder = ref(false)
  const loading = ref(false)
  let isSavingAddress = false

  function getDb() {
    return nuxtApp.$firebase?.db ?? null
  }

  function requireUid(): string | null {
    return authStore.user?.uid ?? null
  }

  // --- ADRESLER ---
  async function fetchAddresses(): Promise<Address[]> {
    const db = getDb()
    const uid = requireUid()
    if (!db || !uid) return []

    const q = query(collection(db, 'addresses'), where('userId', '==', uid))
    const snap = await getDocs(q)
    return snap.docs.map((d) => ({ ...(d.data() as Omit<Address, 'id'>), id: d.id }))
  }

  async function addAddress(input: AddressInput): Promise<Address | null> {
    const db = getDb()
    const uid = requireUid()
    // Kayıt sürerken yapılan ikinci tıklama ikinci bir adres oluşturmasın.
    if (!db || !uid || isSavingAddress) return null

    const id = `addr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    const address: Address = {
      id,
      userId: uid,
      ...input
    }
    isSavingAddress = true
    try {
      await setDoc(doc(db, 'addresses', id), address)
    } finally {
      isSavingAddress = false
    }
    uiStore.addToast('Adres kaydedildi.', 'success')
    return address
  }

  async function updateAddress(id: string, input: AddressInput): Promise<void> {
    const db = getDb()
    const uid = requireUid()
    if (!db || !uid) return

    await updateDoc(doc(db, 'addresses', id), {
      ...input
    })
    uiStore.addToast('Adres güncellendi.', 'success')
  }

  async function deleteAddress(id: string): Promise<void> {
    const db = getDb()
    const uid = requireUid()
    if (!db || !uid) return

    await deleteDoc(doc(db, 'addresses', id))
    uiStore.addToast('Adres silindi.', 'info')
  }

  // --- SİPARİŞLER ---
  async function createOrder(payload: {
    shippingAddressId: string
    shippingMethod: ShippingMethod
    items: CartItem[]
    subtotal: number
    shippingCost: number
    total: number
    extras?: OrderExtras
  }): Promise<Order | null> {
    if (isPlacingOrder.value) return null
    const db = getDb()
    const uid = requireUid()
    if (!db || !uid) {
      uiStore.addToast('Sipariş oluşturmak için giriş yapmalısınız.', 'error')
      return null
    }
    if (payload.items.length === 0) {
      uiStore.addToast('Sepetiniz boş.', 'error')
      return null
    }

    isPlacingOrder.value = true
    try {
      const id = `ORD-${Date.now().toString().slice(-6)}-${Math.random().toString(36).slice(2, 5).toUpperCase()}`
      const order: Order = {
        id,
        userId: uid,
        items: payload.items.map((item) => ({ ...item })),
        shippingAddressId: payload.shippingAddressId,
        shippingMethod: payload.shippingMethod,
        subtotal: payload.subtotal,
        shippingCost: payload.shippingCost,
        total: payload.total,
        status: 'confirmed',
        createdAt: new Date().toISOString()
      }

      // Önce Firestore'a yaz; başarılı olduktan sonra sepeti temizle
      const saved = await writeOrderWithExtras(
        (data) => setDoc(doc(db, 'orders', id), data),
        order,
        payload.extras ?? {}
      )
      // Yazma sürerken oturum değiştiyse sipariş eski üyenindir; ekrandaki sepete dokunulmaz.
      if (requireUid() !== uid) return null
      cartStore.clearCart()
      uiStore.addToast('Siparişiniz başarıyla oluşturuldu.', 'success')
      return saved
    } catch {
      uiStore.addToast('Sipariş oluşturulurken bir hata oluştu. Sepetiniz korundu.', 'error')
      return null
    } finally {
      isPlacingOrder.value = false
    }
  }

  async function fetchOrders(): Promise<Order[]> {
    const db = getDb()
    const uid = requireUid()
    if (!db || !uid) return []

    const q = query(
      collection(db, 'orders'),
      where('userId', '==', uid),
      orderBy('createdAt', 'desc')
    )
    const snap = await getDocs(q)
    return snap.docs.map((d) => ({ ...(d.data() as Omit<Order, 'id'>), id: d.id }))
  }

  async function fetchOrderById(orderId: string): Promise<Order | null> {
    const db = getDb()
    const uid = requireUid()
    if (!db || !uid) return null

    const snap = await getDoc(doc(db, 'orders', orderId))
    if (!snap.exists()) return null
    const data = snap.data() as Omit<Order, 'id'>
    if (data.userId !== uid) return null
    return { ...data, id: snap.id }
  }

  // --- YORUMLAR ---
  async function fetchProductReviews(productId: string): Promise<Review[]> {
    const db = getDb()
    if (!db) return []

    const q = query(
      collection(db, 'reviews'),
      where('productId', '==', productId),
      orderBy('createdAt', 'desc')
    )
    const snap = await getDocs(q)
    return snap.docs.map((d) => ({ ...(d.data() as Omit<Review, 'id'>), id: d.id }))
  }

  async function fetchUserReviews(): Promise<Review[]> {
    const db = getDb()
    const uid = requireUid()
    if (!db || !uid) return []

    const q = query(
      collection(db, 'reviews'),
      where('userId', '==', uid),
      orderBy('createdAt', 'desc')
    )
    const snap = await getDocs(q)
    return snap.docs.map((d) => ({ ...(d.data() as Omit<Review, 'id'>), id: d.id }))
  }

  async function addReview(payload: {
    productId: string
    rating: number
    comment: string
  }): Promise<Review | null> {
    const db = getDb()
    const uid = requireUid()
    const user = authStore.user
    if (!db || !uid || !user) return null

    const id = `rev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    const review: Review = {
      id,
      productId: payload.productId,
      userId: uid,
      userName: user.displayName,
      rating: payload.rating,
      comment: payload.comment.trim(),
      createdAt: new Date().toISOString()
    }
    await setDoc(doc(db, 'reviews', id), review)
    uiStore.addToast('Değerlendirmeniz eklendi.', 'success')
    return review
  }

  async function updateReview(
    reviewId: string,
    payload: { rating: number; comment: string }
  ): Promise<Review | null> {
    const db = getDb()
    const uid = requireUid()
    if (!db || !uid) return null

    const trimmed = payload.comment.trim()
    if (payload.rating < 1 || payload.rating > 5 || trimmed.length < 5) {
      uiStore.addToast('Puan 1-5 arası, yorum en az 5 karakter olmalıdır.', 'error')
      return null
    }

    await updateDoc(doc(db, 'reviews', reviewId), {
      rating: payload.rating,
      comment: trimmed
    })
    uiStore.addToast('Yorumunuz güncellendi.', 'success')
    return null
  }

  async function deleteReview(reviewId: string): Promise<void> {
    const db = getDb()
    const uid = requireUid()
    if (!db || !uid) return

    await deleteDoc(doc(db, 'reviews', reviewId))
    uiStore.addToast('Yorumunuz silindi.', 'info')
  }

  return {
    loading,
    isPlacingOrder,
    fetchAddresses,
    addAddress,
    updateAddress,
    deleteAddress,
    createOrder,
    fetchOrders,
    fetchOrderById,
    fetchProductReviews,
    fetchUserReviews,
    addReview,
    updateReview,
    deleteReview
  }
}
