<script setup lang="ts">
interface Props {
  activeStep?: number
}

withDefaults(defineProps<Props>(), {
  activeStep: 1
})

const steps = ['Adres', 'Kargo', 'Ödeme']
</script>

<template>
  <div class="layout-checkout">
    <header class="layout-checkout__header">
      <div class="container layout-checkout__bar">
        <NuxtLink to="/" class="layout-checkout__brand">ATELIER BOTANICA</NuxtLink>
        <nav aria-label="Ödeme Adımları" class="layout-checkout__steps">
          <span
            v-for="(step, idx) in steps"
            :key="step"
            class="layout-checkout__step"
            :class="{ 'is-active': idx + 1 <= activeStep }"
          >
            {{ idx + 1 }}. {{ step }}
          </span>
        </nav>
      </div>
    </header>
    <main class="container layout-checkout__main">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.layout-checkout {
  min-height: 100vh;
  background-color: #ffffff;
}

.layout-checkout__header {
  background-color: #ffffff;
  border-bottom: 1px solid var(--color-border);
  color: var(--color-text-primary);
  padding: var(--space-4) 0;
}

.layout-checkout__bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
}

.layout-checkout__brand {
  font-family: var(--font-heading);
  font-size: 20px;
  letter-spacing: 0.14em;
}

.layout-checkout__steps {
  display: flex;
  gap: var(--space-4);
  font-size: var(--text-xs);
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.layout-checkout__step {
  opacity: 0.55;
}

.layout-checkout__step.is-active {
  opacity: 1;
  font-weight: 700;
}

.layout-checkout__main {
  padding-top: var(--space-8);
  padding-bottom: var(--space-12);
}
</style>
