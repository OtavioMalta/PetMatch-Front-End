<template>
  <div class="flex items-center space-x-2">
    <Checkbox :id="id" v-model:checked="localValue" />
    <label
      :for="id"
      class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
    >
      {{ label }}
    </label>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { Checkbox } from "@/components/ui/checkbox";

const props = defineProps<{ label: string; modelValue: boolean }>();
const emit = defineEmits<{ (e: "update:modelValue", value: boolean): void }>();

const localValue = computed({
  get: () => props.modelValue,
  set: (val: boolean) => emit("update:modelValue", val),
});

const id = computed(() =>
  `checkbox-${props.label.toLowerCase().replace(/\\s+/g, "-")}`
);
</script>
