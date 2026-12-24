<script setup lang="ts">
import type { ActionResult } from '~/types/cart'

defineProps<{ appliedCode: string; feedback: ActionResult | null }>()
const emit = defineEmits<{ apply: [code: string]; clear: [] }>()

const code = ref('')

function apply(): void {
  emit('apply', code.value)
  code.value = ''
}
</script>

<template>
  <div>
    <div
      v-if="appliedCode"
      class="flex items-center justify-between rounded-md bg-brand/10 px-3 py-2 text-sm text-brand-dark"
    >
      <span>Kupon: <strong>{{ appliedCode }}</strong></span>
      <AtomsBaseButton variant="ghost" size="sm" @click="emit('clear')">Kaldır</AtomsBaseButton>
    </div>

    <form v-else class="flex items-end gap-2" @submit.prevent="apply">
      <MoleculesFormField v-model="code" class="flex-1" label="İndirim kuponu" placeholder="WATSONS10" autocomplete="off" />
      <AtomsBaseButton type="submit" variant="secondary">Uygula</AtomsBaseButton>
    </form>

    <p
      v-if="feedback"
      role="status"
      class="mt-2 text-xs font-medium"
      :class="feedback.ok ? 'text-brand-dark' : 'text-rose-600'"
    >
      {{ feedback.message }}
    </p>
  </div>
</template>
