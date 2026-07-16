<template>
  <section class="counter-card">
    <div class="counter-card__head">
      <div>
        <p class="counter-card__label">{{ label }}</p>
        <h3 class="counter-card__value">{{ modelValue }}</h3>
      </div>
      <q-badge color="orange-8" text-color="black" class="counter-card__badge">
        счетчик
      </q-badge>
    </div>

    <div class="counter-card__actions">
      <q-btn
          round
          unelevated
          color="dark"
          icon="remove"
          class="counter-card__button counter-card__button--ghost"
          @click="$emit('decrement')"
      />

      <q-input
          :model-value="modelValue"
          type="number"
          min="0"
          outlined
          standout
          bg-color="grey-10"
          class="counter-card__input"
          @update:model-value="$emit('update:modelValue', Number($event) || 0)"
      />

      <q-btn
          round
          unelevated
          color="orange-8"
          text-color="black"
          icon="add"
          class="counter-card__button"
          @click="$emit('increment')"
      />
    </div>
  </section>
</template>

<script setup>
defineProps({
  label: {
    type: String,
    required: true
  },
  modelValue: {
    type: Number,
    required: true
  }
})

defineEmits(['update:modelValue', 'increment', 'decrement'])
</script>