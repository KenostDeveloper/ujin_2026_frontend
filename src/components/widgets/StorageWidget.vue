<script setup lang="ts">
import WidgetShell from "./WidgetShell.vue";

interface StorageData {
    stats?: {
        total?: number;
        free?: number;
    };
}

interface Props {
    storage?: StorageData | null;
}

const props = defineProps<Props>();

const total = props.storage?.stats?.total || 0;
const free = props.storage?.stats?.free || 0;

const getProgressColor = () => {
    const percent = total > 0 ? (free / total) * 100 : 0;
    if (percent > 50) return "text-green-500";
    if (percent > 20) return "text-yellow-500";
    return "text-red-500";
};
</script>

<template>
    <WidgetShell>
        <div class="flex h-full w-full justify-center p-[48px]">
            <div class="flex flex-col flex-1 gap-[24px]">
                <div class="flex items-center gap-4">
                    <div class="text-3xl font-bold text-[var(--text-color)]">
                        Кладовые
                    </div>
                </div>

                <div class="flex flex-col gap-[16px]">
                    <div class="flex items-baseline gap-[16px]">
                        <div
                            :class="['text-8xl font-bold', getProgressColor()]"
                        >
                            {{ free }}
                        </div>
                        <div class="text-3xl text-[var(--text-color)]/50">
                            / {{ total }}
                        </div>
                    </div>

                    <div class="text-2xl text-[var(--text-color)]/60">
                        свободных кладовых
                    </div>
                </div>

                <div
                    class="mt-4 h-3 w-full overflow-hidden rounded-full bg-[var(--bg-color)]"
                >
                    <div
                        class="h-full rounded-full transition-all duration-500"
                        :class="[
                            total > 0 && free / total > 0.5
                                ? 'bg-green-500'
                                : '',
                            total > 0 &&
                            free / total <= 0.5 &&
                            free / total > 0.2
                                ? 'bg-yellow-500'
                                : '',
                            total > 0 && free / total <= 0.2
                                ? 'bg-red-500'
                                : '',
                            total === 0 ? 'bg-gray-500' : '',
                        ]"
                        :style="{
                            width:
                                total > 0 ? `${(free / total) * 100}%` : '0%',
                        }"
                    ></div>
                </div>
            </div>
        </div>
    </WidgetShell>
</template>
