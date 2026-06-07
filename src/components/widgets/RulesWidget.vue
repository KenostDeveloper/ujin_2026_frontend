<script setup lang="ts">
import WidgetShell from "./WidgetShell.vue";

interface Props {
    rulesText?: string;
}

const props = defineProps<Props>();
</script>

<template>
    <WidgetShell>
        <div class="h-full w-full p-[48px]">
            <div class="flex h-full flex-col gap-[32px]">
                <div class="flex items-center gap-4">
                    <div class="text-4xl font-bold text-[var(--text-color)]">
                        Правила ЖК
                    </div>
                </div>

                <div class="flex-1 overflow-auto">
                    <div
                        class="text-[40px] leading-relaxed text-[var(--text-color)]/80 whitespace-pre-wrap"
                    >
                        {{ rulesText }}
                    </div>
                </div>
            </div>
        </div>
    </WidgetShell>
</template>

<style scoped>
.overflow-auto {
    overflow-y: auto;
    scrollbar-width: thin;
}

.overflow-auto::-webkit-scrollbar {
    width: 8px;
}

.overflow-auto::-webkit-scrollbar-track {
    background: transparent;
}

.overflow-auto::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.2);
    border-radius: 4px;
}
</style>
