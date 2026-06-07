<script setup lang="ts">
import WidgetShell from "./WidgetShell.vue";

interface WeatherData {
    city?: string;
    temperature_c?: string;
    feels_like_c?: string;
    weather?: string;
    wind_ms?: number;
    wind_direction?: string;
}

interface Props {
    weather?: WeatherData | null;
}

const props = defineProps<Props>();
</script>

<template>
    <WidgetShell>
        <div class="flex h-full w-full flex-col p-[48px]">
            <div class="flex items-center justify-between mb-6">
                <div class="flex items-center gap-3">
                    <div class="text-3xl font-bold text-[var(--text-color)]">
                        Погода
                    </div>
                </div>
                <div class="text-xl text-[var(--text-color)]/50">
                    {{ weather?.city }}
                </div>
            </div>

            <div class="flex flex-1 items-end justify-between">
                <div>
                    <div
                        class="text-8xl font-bold text-[var(--text-color)] mb-2"
                    >
                        {{ weather?.temperature_c }}°
                    </div>
                </div>

                <div class="text-right">
                    <div
                        class="text-3xl font-semibold text-[var(--text-color)] mb-3"
                    >
                        {{ weather?.weather }}
                    </div>
                    <div class="text-lg text-[var(--text-color)]/50">
                        {{ weather?.wind_ms }} м/с,
                        {{ weather?.wind_direction }}
                    </div>
                </div>
            </div>
        </div>
    </WidgetShell>
</template>
