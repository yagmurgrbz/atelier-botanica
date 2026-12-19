<script setup lang="ts">
import AppTag from '../atoms/AppTag.vue'

interface Props {
  label: string
  value: string
  active?: boolean
}

withDefaults(defineProps<Props>(), {
  active: false
})

const emit = defineEmits<{
  toggle: [value: string]
  remove: [value: string]
}>()
</script>

<template>
  <AppTag
    :label="label"
    :active="active"
    :removable="active"
    @click="emit('toggle', value)"
    @remove="emit('remove', value)"
  />
</template>
