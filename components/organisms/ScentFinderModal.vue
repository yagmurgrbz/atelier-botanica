<script setup lang="ts">
import { computed, ref } from 'vue'
import AppButton from '~/components/atoms/AppButton.vue'
import AppIcon from '~/components/atoms/AppIcon.vue'

interface Props {
  open: boolean
}

defineProps<Props>()

const emit = defineEmits<{
  close: []
}>()

const step = ref<1 | 2 | 3 | 4>(1)
const recipient = ref<'self' | 'gift'>('self')
const scentFamily = ref<'citrus' | 'floral' | 'woody' | 'oriental'>('woody')
const usage = ref<'parfum' | 'home' | 'cologne'>('parfum')

interface Recommendation {
  title: string
  subtitle: string
  description: string
  to: string
  cta: string
}

const recommendation = computed<Recommendation>(() => {
  if (usage.value === 'home') {
    return {
      title: 'Ev Atmosferi & Mum Seçkisi',
      subtitle: scentFamily.value === 'oriental' ? 'Baharatlı Amber & Tarçın' : 'Doğal Botanik Difüzör',
      description:
        'Yaşam alanlarınıza kalıcı ve dengeli bir atmosfer katan çubuklu oda kokuları ve doğal balmumu mumlar.',
      to: '/category/ev-kokulari',
      cta: 'Ev Kokularını Keşfet'
    }
  }
  if (usage.value === 'cologne') {
    return {
      title: 'İmza Kolonya Ritüeli',
      subtitle: scentFamily.value === 'citrus' ? 'Mandarin & Yeşil Çay' : '1895 Lavanta & Bergamot',
      description:
        'Günün her anında ferahlık sunan, yüksek esanslı cam şişe ve refill seçenekli kolonya koleksiyonumuz.',
      to: '/category/kolonya',
      cta: 'Kolonyaları Keşfet'
    }
  }
  if (recipient.value === 'gift') {
    return {
      title: 'Özel Tasarım Hediye Kutusu',
      subtitle: 'Sevdiklerinize Özel Seçki',
      description:
        'İmza parfüm, el kremi ve seyahat boylarını bir araya getiren şık hediye setleri.',
      to: '/category/hediye-setleri',
      cta: 'Hediye Setlerini Gör'
    }
  }
  const map: Record<typeof scentFamily.value, Recommendation> = {
    citrus: {
      title: 'Ferah Turunçgil & Yeşil Notalar',
      subtitle: 'Mandarin & Verbena Koleksiyonu',
      description: 'Enerjik bergamot, mandalina ve beyaz çay notalarıyla taze bir imza.',
      to: '/collections/green-tea',
      cta: 'Koleksiyona Git'
    },
    floral: {
      title: 'Zarif Çiçeksi Buket',
      subtitle: 'İstanbul & Pera Koleksiyonu',
      description: 'Şakayık, yasemin ve gül yapraklarının sofistike uyumu.',
      to: '/collections/pera',
      cta: 'Koleksiyona Git'
    },
    woody: {
      title: 'Odunsu & Aromatik İmza',
      subtitle: '1895 & Niş Parfüm Seçkisi',
      description: 'Sedir ağacı, vetiver ve tütsü notalarıyla derin ve kalıcı karakter.',
      to: '/category/nis-parfum',
      cta: 'Niş Parfümleri Gör'
    },
    oriental: {
      title: 'Sıcak Oryantal & Baharatlı',
      subtitle: 'İstanbul İmza Koleksiyonu',
      description: 'Safran, tarçın, amber ve vanilyanın büyüleyici sıcaklığı.',
      to: '/collections/istanbul',
      cta: 'İstanbul Koleksiyonuna Git'
    }
  }
  return map[scentFamily.value]
})

function resetQuiz(): void {
  step.value = 1
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="scent-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="İmza Kokunu Bul"
      @click.self="emit('close')"
    >
      <div class="scent-modal">
        <div class="scent-modal__head">
          <div>
            <p class="scent-modal__eyebrow">Kişisel Koku Danışmanı</p>
            <h2 class="scent-modal__title">İmza Kokunu Bul</h2>
          </div>
          <button
            type="button"
            class="scent-modal__close"
            aria-label="Kapat"
            @click="emit('close')"
          >
            <AppIcon name="close" :size="20" />
          </button>
        </div>

        <div v-if="step === 1" class="scent-modal__body">
          <p class="scent-modal__question">1/3 — Bu kokuyu kimin için arıyorsunuz?</p>
          <div class="scent-modal__options">
            <button
              type="button"
              class="scent-option"
              :class="{ 'is-selected': recipient === 'self' }"
              @click="recipient = 'self'; step = 2"
            >
              <strong>Kendim İçin</strong>
              <span>Günlük veya özel anlar için imza koku</span>
            </button>
            <button
              type="button"
              class="scent-option"
              :class="{ 'is-selected': recipient === 'gift' }"
              @click="recipient = 'gift'; step = 2"
            >
              <strong>Hediye Olarak</strong>
              <span>Sevdikleriniz için özel kutulu setler</span>
            </button>
          </div>
        </div>

        <div v-else-if="step === 2" class="scent-modal__body">
          <p class="scent-modal__question">2/3 — Hangi koku ailesi sizi daha çok yansıtır?</p>
          <div class="scent-modal__options scent-modal__options--grid">
            <button
              type="button"
              class="scent-option"
              @click="scentFamily = 'citrus'; step = 3"
            >
              <strong>Ferah & Turunçgil</strong>
              <span>Bergamot, mandalina, yeşil çay</span>
            </button>
            <button
              type="button"
              class="scent-option"
              @click="scentFamily = 'floral'; step = 3"
            >
              <strong>Çiçeksi & Zarif</strong>
              <span>Gül, yasemin, şakayık</span>
            </button>
            <button
              type="button"
              class="scent-option"
              @click="scentFamily = 'woody'; step = 3"
            >
              <strong>Odunsu & Derin</strong>
              <span>Sedir, sandal ağacı, vetiver</span>
            </button>
            <button
              type="button"
              class="scent-option"
              @click="scentFamily = 'oriental'; step = 3"
            >
              <strong>Baharatlı & Amber</strong>
              <span>Safran, tarçın, sıcak amber</span>
            </button>
          </div>
          <button type="button" class="scent-modal__back" @click="step = 1">← Geri</button>
        </div>

        <div v-else-if="step === 3" class="scent-modal__body">
          <p class="scent-modal__question">3/3 — Hangi ürün formunu tercih edersiniz?</p>
          <div class="scent-modal__options">
            <button
              type="button"
              class="scent-option"
              @click="usage = 'parfum'; step = 4"
            >
              <strong>Eau de Parfum</strong>
              <span>Yoğun ve kalıcı ten kokusu</span>
            </button>
            <button
              type="button"
              class="scent-option"
              @click="usage = 'cologne'; step = 4"
            >
              <strong>İmza Kolonya</strong>
              <span>Ferahlatıcı günlük ritüel</span>
            </button>
            <button
              type="button"
              class="scent-option"
              @click="usage = 'home'; step = 4"
            >
              <strong>Ev Kokusu & Mum</strong>
              <span>Yaşam alanları için atmosfer</span>
            </button>
          </div>
          <button type="button" class="scent-modal__back" @click="step = 2">← Geri</button>
        </div>

        <div v-else class="scent-modal__body scent-modal__result">
          <p class="scent-modal__eyebrow">{{ recommendation.subtitle }}</p>
          <h3 class="scent-modal__result-title">{{ recommendation.title }}</h3>
          <p class="scent-modal__result-desc">{{ recommendation.description }}</p>
          <div class="scent-modal__actions">
            <NuxtLink :to="recommendation.to" @click="emit('close')">
              <AppButton variant="dark" size="lg">{{ recommendation.cta }}</AppButton>
            </NuxtLink>
            <AppButton variant="outline" size="lg" @click="resetQuiz">Testi Tekrarla</AppButton>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.scent-modal-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(20, 20, 19, 0.55);
  z-index: 90;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-4);
}

.scent-modal {
  width: 100%;
  max-width: 560px;
  background-color: var(--color-bg-surface);
  border: 1px solid var(--color-border);
  padding: var(--space-6);
}

.scent-modal__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-4);
  margin-bottom: var(--space-6);
}

.scent-modal__eyebrow {
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--color-accent-gold);
  margin-bottom: var(--space-1);
}

.scent-modal__title {
  font-size: var(--text-2xl);
  color: var(--color-text-primary);
}

.scent-modal__close {
  border: 0;
  background: transparent;
  cursor: pointer;
  padding: var(--space-1);
  color: var(--color-text-primary);
}

.scent-modal__question {
  font-size: var(--text-base);
  font-weight: 500;
  color: var(--color-text-primary);
  margin-bottom: var(--space-4);
}

.scent-modal__options {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-3);
}

@media (min-width: 640px) {
  .scent-modal__options--grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.scent-option {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  padding: var(--space-4);
  border: 1px solid var(--color-border-strong);
  background-color: var(--color-bg-page);
  text-align: left;
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.scent-option:hover,
.scent-option.is-selected {
  border-color: var(--color-text-primary);
  background-color: var(--color-bg-surface);
}

.scent-option strong {
  font-size: var(--text-sm);
  color: var(--color-text-primary);
}

.scent-option span {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}

.scent-modal__back {
  margin-top: var(--space-4);
  border: 0;
  background: transparent;
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  cursor: pointer;
}

.scent-modal__result-title {
  font-size: var(--text-xl);
  color: var(--color-text-primary);
  margin-bottom: var(--space-2);
}

.scent-modal__result-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: 1.6;
  margin-bottom: var(--space-6);
}

.scent-modal__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}
</style>
