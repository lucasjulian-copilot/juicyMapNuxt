<script setup lang="ts">
import { computed } from "vue";
import type { ConnectorType } from "#shared/types/station";

interface ConnectorOption {
  value: ConnectorType;
  label: string;
}

const CONNECTOR_OPTIONS: ConnectorOption[] = [
  { value: "type2", label: "Type 2" },
  { value: "ccs", label: "Combo CCS" },
  { value: "chademo", label: "CHAdeMO" },
  { value: "domestic", label: "Domestique" },
];

const model = defineModel<ConnectorType[]>({ default: () => [] });

const statusText = computed(() => {
  const count = model.value.length;
  if (count === 0) return "Toutes";
  return count === 1 ? "1 sélectionné" : `${count} sélectionnés`;
});

function isSelected(type: ConnectorType): boolean {
  return model.value.includes(type);
}

function setSelected(type: ConnectorType, checked: boolean) {
  if (checked) {
    if (!model.value.includes(type)) {
      model.value = [...model.value, type];
    }
  } else {
    model.value = model.value.filter((item) => item !== type);
  }
}
</script>

<template>
  <fieldset class="flex flex-col gap-2.5">
    <legend class="sr-only">Type de connecteur</legend>
    <div class="flex items-center justify-between gap-2">
      <Typography
        as="span"
        size="xs"
        weight="semibold"
        tracking="wider"
        color="muted"
        class="uppercase"
      >
        TYPE DE CONNECTEUR
      </Typography>
      <Typography as="span" size="xs" weight="medium" color="muted">
        {{ statusText }}
      </Typography>
    </div>

    <div class="grid grid-cols-2 gap-2.5">
      <AtomsCheckboxCard
        v-for="connector in CONNECTOR_OPTIONS"
        :key="connector.value"
        :label="connector.label"
        :value="connector.value"
        :model-value="isSelected(connector.value)"
        @update:model-value="setSelected(connector.value, $event)"
      />
    </div>
  </fieldset>
</template>
