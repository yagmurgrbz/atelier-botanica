<script setup lang="ts">
interface Props {
  currentStep: 1 | 2 | 3
}

defineProps<Props>()

const steps = [
  { number: 1 as const, label: 'Teslimat Adresi' },
  { number: 2 as const, label: 'Kargo Yöntemi' },
  { number: 3 as const, label: 'Ödeme Simülasyonu' }
]
</script>

<template>
  <nav class="checkout-stepper" aria-label="Ödeme Adımları">
    <ol class="checkout-stepper__list">
      <li
        v-for="step in steps"
        :key="step.number"
        class="checkout-stepper__item"
        :class="{
          'is-active': step.number === currentStep,
          'is-done': step.number < currentStep
        }"
      >
        <span class="checkout-stepper__num">{{ step.number }}</span>
        <span class="checkout-stepper__label">{{ step.label }}</span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.checkout-stepper {
  margin-bottom: var(--space-6);
}

.checkout-stepper__list {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-3);
  list-style: none;
  padding: 0;
  margin: 0;
}

.checkout-stepper__item {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-3);
  border: 1px solid var(--color-border);
  background-color: var(--color-bg-surface);
  color: var(--color-text-muted);
  font-size: var(--text-xs);
}

.checkout-stepper__item.is-active {
  border-color: var(--color-text-primary);
  color: var(--color-text-primary);
  font-weight: 600;
}

.checkout-stepper__item.is-done {
  border-color: var(--color-accent-primary);
  color: var(--color-accent-primary);
}

.checkout-stepper__num {
  width: 24px;
  height: 24px;
  border: 1px solid currentColor;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

/* Dar ekranda numara üstte, yazı altta: uzun etiket kutudan taşmasın. */
@media (max-width: 480px) {
  .checkout-stepper__item {
    flex-direction: column;
    text-align: center;
  }
}
</style>
