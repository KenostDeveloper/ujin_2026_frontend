<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import WidgetShell from "./WidgetShell.vue";

const API_BASE_URL = import.meta.env.VITE_BASE_API;

const imgRef = ref<HTMLImageElement | null>(null);
let intervalId: number | null = null;

const startStream = () => {
    if (!imgRef.value) return;

    // MJPEG стрим просто обновляет картинку каждые 100-200мс
    imgRef.value.src = `${API_BASE_URL}/video/feed?t=${Date.now()}`;

    intervalId = window.setInterval(() => {
        if (imgRef.value) {
            imgRef.value.src = `${API_BASE_URL}/video/feed?t=${Date.now()}`;
        }
    }, 100);
};

onMounted(() => {
    startStream();
});

onUnmounted(() => {
    if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
    }
});
</script>

<template>
    <WidgetShell>
        <div class="h-full w-full overflow-hidden rounded-[36px] bg-black">
            <img
                ref="imgRef"
                class="h-full w-full object-cover"
                alt="video stream"
            />
        </div>
    </WidgetShell>
</template>
