<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from "vue";
import WidgetShell from "./WidgetShell.vue";

interface MediaFile {
    url: string;
    type: "image" | "video";
}

interface Props {
    mediaFiles?: MediaFile[];
    displayInterval?: number;
    transitionEffect?: string;
}

const props = withDefaults(defineProps<Props>(), {
    mediaFiles: () => [],
    displayInterval: 5000,
    transitionEffect: "fade",
});

const currentIndex = ref(0);
let intervalId: number | null = null;

const hasMedia = computed(
    () => props.mediaFiles && props.mediaFiles.length > 0,
);
const currentMedia = computed(() => props.mediaFiles[currentIndex.value]);

function nextSlide() {
    if (props.mediaFiles.length > 1) {
        currentIndex.value = (currentIndex.value + 1) % props.mediaFiles.length;
    }
}

function startCarousel() {
    if (intervalId) {
        clearInterval(intervalId);
    }

    if (props.mediaFiles.length > 1) {
        intervalId = window.setInterval(nextSlide, props.displayInterval);
    }
}

function stopCarousel() {
    if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
    }
}

onMounted(() => {
    startCarousel();
});

onUnmounted(() => {
    stopCarousel();
});
</script>

<template>
    <WidgetShell>
        <div class="relative h-full w-full overflow-hidden">
            <div
                v-if="hasMedia"
                class="h-full w-full transition-all duration-500"
                :class="{
                    'opacity-100': true,
                }"
            >
                <img
                    v-if="currentMedia.type === 'image'"
                    :src="currentMedia.url"
                    class="h-full w-full object-cover"
                    alt="banner"
                />
                <video
                    v-else-if="currentMedia.type === 'video'"
                    :src="currentMedia.url"
                    class="h-full w-full object-cover"
                    autoplay
                    muted
                    loop
                />
            </div>

            <div v-else class="h-full w-full p-[56px]">
                <div class="flex h-full w-full flex-col justify-end gap-[24px]">
                    <div
                        class="h-[52px] w-[180px] rounded-full bg-[var(--bg-color)]"
                    ></div>

                    <div class="grid gap-[18px]">
                        <div
                            class="h-[72px] w-[72%] rounded-[24px] bg-[var(--bg-color)]"
                        ></div>
                        <div
                            class="h-[42px] w-[52%] rounded-[18px] bg-[var(--bg-color)]"
                        ></div>
                    </div>
                </div>
            </div>

            <div
                v-if="mediaFiles.length > 1"
                class="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2"
            >
                <div
                    v-for="(_, idx) in mediaFiles"
                    :key="idx"
                    class="h-1.5 rounded-full transition-all"
                    :class="[
                        idx === currentIndex
                            ? 'w-6 bg-white'
                            : 'w-1.5 bg-white/50',
                    ]"
                ></div>
            </div>
        </div>
    </WidgetShell>
</template>

<style scoped>
.transition-all {
    transition-property: all;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}
</style>
