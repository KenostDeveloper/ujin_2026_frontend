<script setup lang="ts">
interface EmergencyData {
    emergency_text?: string;
    priority?: number;
    expires_at?: string;
}

defineProps<{
    data?: EmergencyData | null;
}>();
</script>

<template>
    <section
        v-if="data"
        class="relative h-[180px] overflow-hidden rounded-[28px] bg-[var(--red-color)] shadow-xl flex items-center justify-center"
    >
        <div class="text-white text-center">
            <div class="text-[64px] font-bold">
                {{ data.emergency_text }}
            </div>
        </div>
    </section>
</template>
