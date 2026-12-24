import { beforeAll, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useAuthStore } from '../stores/auth'
import { useFirestoreData } from '../composables/useFirestoreData'

const fb = vi.hoisted(() => ({ writes: [] as string[], release: (): void => undefined }))

vi.mock('firebase/firestore', () => ({
  doc: (_db: unknown, collectionName: string, id: string) => `${collectionName}/${id}`,
  setDoc: (path: string) => {
    fb.writes.push(path)
    return new Promise<void>((resolve) => (fb.release = resolve))
  },
  collection: () => ({}),
  query: () => ({}),
  where: () => ({}),
  orderBy: () => ({}),
  getDoc: async () => ({}),
  getDocs: async () => ({ docs: [] }),
  updateDoc: async () => undefined,
  deleteDoc: async () => undefined
}))

beforeAll(() => {
  vi.stubGlobal('useNuxtApp', () => ({ $firebase: { db: {} } }))
  setActivePinia(createPinia())
  useAuthStore().setUser({ uid: 'uye-a', email: 'a@example.test', displayName: 'A', createdAt: '2026-01-01T00:00:00.000Z' })
})

const address = {
  title: 'Ev',
  fullName: 'Üye A',
  phone: '5550000000',
  city: 'İstanbul',
  district: 'Şişli',
  addressLine: 'Deneme Sokak No 1',
  postalCode: '',
  isDefault: false
}

describe('Adres kaydı', () => {
  it('kayıt sürerken ikinci tıklama ikinci adres oluşturmaz, sonraki kayıt engellenmez', async () => {
    const { addAddress } = useFirestoreData()
    const first = addAddress(address)
    expect(await addAddress(address)).toBeNull()
    expect(fb.writes).toHaveLength(1)
    fb.release()
    expect(await first).not.toBeNull()

    const next = addAddress(address)
    fb.release()
    expect(await next).not.toBeNull()
    expect(fb.writes).toHaveLength(2)
  })
})
