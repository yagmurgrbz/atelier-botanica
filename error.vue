<script setup lang="ts">
import { computed } from 'vue'
import { clearError } from '#app'
import type { NuxtError } from '#app'
import DefaultPageShell from '~/components/organisms/DefaultPageShell.vue'
import AppButton from '~/components/atoms/AppButton.vue'

interface Props {
  error: NuxtError
}

const props = defineProps<Props>()

const isNotFound = computed(() => props.error.statusCode === 404)

useSeoMeta({
  title: isNotFound.value
    ? 'Sayfa Bulunamadı (404) | Atelier Botanica'
    : 'Bir Hata Oluştu | Atelier Botanica',
  description: 'Aradığınız sayfa veya ürün bulunamadı.'
})

function handleGoHome(): void {
  clearError({ redirect: '/' })
}
</script>

<template>
  <DefaultPageShell>
    <section class="container error-page" aria-label="Hata Sayfası">
      <p class="error-page__code">{{ error.statusCode || 500 }}</p>
      <h1 class="error-page__title">
        {{ isNotFound ? 'Aradığınız Sayfa Bulunamadı' : 'Beklenmeyen Bir Hata Oluştu' }}
      </h1>
      <p class="error-page__desc">
        {{
          isNotFound
            ? 'İstediğiniz ürün, kategori veya sayfa kaldırılmış ya da adresi değişmiş olabilir.'
            : error.statusMessage || 'İşleminiz sırasında bir sorun yaşandı. Lütfen tekrar deneyin.'
        }}
      </p>
      <div class="error-page__actions">
        <AppButton variant="dark" @click="handleGoHome">Ana Sayfaya Dön</AppButton>
        <NuxtLink to="/category/parfum">
          <AppButton variant="outline">Koleksiyonları Keşfet</AppButton>
        </NuxtLink>
      </div>
    </section>
  </DefaultPageShell>
</template>

<style scoped>
.error-page {
  padding-top: var(--space-16);
  padding-bottom: var(--space-16);
  text-align: center;
  max-width: 560px;
}

.error-page__code {
  font-family: var(--font-heading);
  font-size: 64px;
  line-height: 1;
  color: var(--color-accent-gold);
  margin-bottom: var(--space-3);
}

.error-page__title {
  font-size: clamp(24px, 3vw, 34px);
  color: var(--color-text-primary);
  margin-bottom: var(--space-3);
}

.error-page__desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: 1.6;
  margin-bottom: var(--space-6);
}

.error-page__actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: var(--space-3);
}
</style>
