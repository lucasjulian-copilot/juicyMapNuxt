<script setup lang="ts">
import { useId } from "vue";

const model = defineModel<boolean>({ default: true });
const switchId = useId();
</script>

<template>
  <div class="flex items-center justify-between gap-3">
    <div class="flex flex-col gap-0.5">
      <div class="flex items-center gap-2">
        <AtomsStatusDot status="success" size="sm" />
        <label :for="switchId" class="cursor-pointer">
          <Typography as="span" size="sm" weight="semibold" color="highlighted">
            Opérationnelles uniquement
          </Typography>
        </label>
      </div>
      <Typography as="p" size="xs" color="muted">
        Bornes fonctionnelles et disponibles
      </Typography>
    </div>

    <AtomsSwitch
      :id="switchId"
      v-model="model"
      aria-label="Opérationnelles uniquement"
    />
  </div>
</template>
