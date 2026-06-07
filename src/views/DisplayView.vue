<script setup lang="ts">
import { ref, onMounted, computed, watch, onBeforeUnmount } from "vue";
import { useRoute } from "vue-router";

import BannerWidget from "../components/widgets/BannerWidget.vue";
import CamerasWidget from "../components/widgets/CamerasWidget.vue";
import EmergencyWidget from "../components/widgets/EmergencyWidget.vue";
import NewsWidget from "../components/widgets/NewsWidget.vue";
import ParkingWidget from "../components/widgets/ParkingWidget.vue";
import RulesWidget from "../components/widgets/RulesWidget.vue";
import StorageWidget from "../components/widgets/StorageWidget.vue";
import WeatherWidget from "../components/widgets/WeatherWidget.vue";

type DisplayTheme = "default" | "dark" | "contrast";

const API_BASE_URL = import.meta.env.VITE_BASE_API;
const API_DISPLAYS_URL = `${API_BASE_URL}/api/client/displays`;

const DESIGN_WIDTH = 2160;
const DESIGN_HEIGHT = 3840;
const REFRESH_INTERVAL = 5 * 60 * 1000;

const route = useRoute();
const code = computed(() => route.params.code as string);

const activeTheme = ref<DisplayTheme>("default");
const screenScale = ref(1);
const isLoading = ref(true);
const error = ref<string | null>(null);
const emergencyEnabled = ref(false);
const emergencyData = ref<any>(null);
const ujinData = ref<any>(null);
const displayData = ref<any>(null);
const weatherData = ref<any>(null);

interface WidgetItem {
    type: string;
    title: string;
    x: number;
    y: number;
    w: number;
    h: number;
    settings?: any;
    rulesData?: any;
}

const widgetsList = ref<WidgetItem[]>([]);

const widgetComponents: Record<string, any> = {
    banner: BannerWidget,
    news: NewsWidget,
    rules: RulesWidget,
    parking: ParkingWidget,
    storage: StorageWidget,
    weather: WeatherWidget,
    cameras: CamerasWidget,
};

const screenStyle = computed(() => {
    return {
        transform: `scale(${screenScale.value})`,
    };
});

let refreshTimer: number | null = null;

async function sendPing(displayId: number) {
    try {
        const url = `${API_BASE_URL}/api/ping/${displayId}`;
        await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
        });
    } catch (err) {
        console.error("Ошибка отправки ping:", err);
    }
}

async function fetchDisplayData(displayCode: string) {
    if (!displayCode) return;

    isLoading.value = true;
    error.value = null;

    try {
        const url = `${API_DISPLAYS_URL}/${displayCode}/payload`;
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Ошибка HTTP: ${response.status}`);
        }

        const data = await response.json();

        if (data.template && data.template.widgets) {
            if (data.display && data.display.id) {
                await sendPing(data.display.id);
            }

            if (data.display) {
                displayData.value = data.display;
            }

            if (data.ujin_data) {
                ujinData.value = data.ujin_data;
            }

            if (data.weather) {
                weatherData.value = data.weather;
            }

            const widgets = data.template.widgets.map(
                (widget: WidgetItem, index: number) => {
                    let updatedWidget = { ...widget };

                    if (
                        widget.type === "banner" &&
                        data.display?.meta?.banner_widgets
                    ) {
                        const bannerKey = `widget_undefined_${index}`;
                        const bannerData =
                            data.display.meta.banner_widgets[bannerKey];

                        if (bannerData) {
                            const mediaFiles = (
                                bannerData.mediaFiles || []
                            ).map((file: any) => ({
                                ...file,
                                url: file.url.startsWith("http")
                                    ? file.url
                                    : `${API_BASE_URL}${file.url}`,
                            }));

                            updatedWidget = {
                                ...updatedWidget,
                                settings: {
                                    ...widget.settings,
                                    mediaFiles: mediaFiles,
                                    displayInterval:
                                        bannerData.displayInterval || 5000,
                                    transitionEffect:
                                        bannerData.transitionEffect || "fade",
                                },
                            };
                        }
                    }

                    if (
                        widget.type === "rules" &&
                        data.display?.meta?.rules_widgets
                    ) {
                        const rulesKey = `widget_undefined_${index}`;
                        const rulesData =
                            data.display.meta.rules_widgets[rulesKey];

                        if (rulesData) {
                            updatedWidget = {
                                ...updatedWidget,
                                rulesData: rulesData,
                            };
                        }
                    }

                    return updatedWidget;
                },
            );

            widgetsList.value = widgets;

            if (data.template.theme) {
                activeTheme.value = data.template.theme;
            }

            if (data.emergency) {
                emergencyEnabled.value = true;
                emergencyData.value = data.emergency;
            } else {
                emergencyEnabled.value = false;
                emergencyData.value = null;
            }
        } else {
            throw new Error("Некорректная структура данных");
        }
    } catch (err) {
        console.error("Ошибка загрузки:", err);
        error.value = "Не удалось загрузить данные дисплея";
        widgetsList.value = [];
    } finally {
        isLoading.value = false;
    }
}

function startRefreshTimer() {
    if (refreshTimer) {
        clearInterval(refreshTimer);
    }

    refreshTimer = window.setInterval(() => {
        if (code.value) {
            fetchDisplayData(code.value);
        }
    }, REFRESH_INTERVAL);
}

function stopRefreshTimer() {
    if (refreshTimer) {
        clearInterval(refreshTimer);
        refreshTimer = null;
    }
}

function getWidgetProps(widget: WidgetItem) {
    switch (widget.type) {
        case "banner":
            return {
                mediaFiles: widget.settings?.mediaFiles || [],
                displayInterval: widget.settings?.displayInterval || 5000,
                transitionEffect: widget.settings?.transitionEffect || "fade",
            };
        case "news":
            return { news: ujinData.value?.news || [] };
        case "parking":
            return { parking: ujinData.value?.parking || null };
        case "storage":
            return { storage: ujinData.value?.storage || null };
        case "rules":
            return {
                rulesText:
                    widget.rulesData?.textContent || "Правила не указаны",
            };
        case "weather":
            return { weather: weatherData.value || null };
        default:
            return {};
    }
}

function updateScreenScale() {
    const widthScale = window.innerWidth / DESIGN_WIDTH;
    const heightScale = window.innerHeight / DESIGN_HEIGHT;
    const nextScale = Math.min(widthScale, heightScale);
    screenScale.value =
        Number.isFinite(nextScale) && nextScale > 0 ? nextScale : 1;
}

function watchCodeChange() {
    if (code.value) {
        fetchDisplayData(code.value);
        startRefreshTimer();
    }
}

onMounted(() => {
    updateScreenScale();
    watchCodeChange();
    window.addEventListener("resize", updateScreenScale);
});

watch(code, () => {
    stopRefreshTimer();
    watchCodeChange();
});

onBeforeUnmount(() => {
    stopRefreshTimer();
    window.removeEventListener("resize", updateScreenScale);
});
</script>

<template>
    <div
        v-if="isLoading"
        class="viewport flex items-center justify-center"
        :class="`theme-${activeTheme}`"
    >
        <div class="text-center">
            <div class="text-2xl">Загрузка дисплея...</div>
        </div>
    </div>

    <div
        v-else-if="error"
        class="viewport flex items-center justify-center"
        :class="`theme-${activeTheme}`"
    >
        <div class="text-center max-w-md p-8">
            {{ error }}
            <button
                @click="fetchDisplayData(code)"
                class="px-6 py-2 mt-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
            >
                Повторить
            </button>
        </div>
    </div>

    <div v-else class="viewport" :class="`theme-${activeTheme}`">
        <div class="screen" :style="screenStyle">
            <EmergencyWidget
                v-if="emergencyEnabled && emergencyData"
                :data="emergencyData"
            />

            <main class="layout-grid">
                <section
                    v-for="(widget, index) in widgetsList"
                    :key="index"
                    class="min-h-0 min-w-0"
                    :style="{
                        gridColumn: `${widget.x} / span ${widget.w}`,
                        gridRow: `${widget.y} / span ${widget.h}`,
                    }"
                >
                    <component
                        :is="widgetComponents[widget.type]"
                        v-bind="getWidgetProps(widget)"
                    />
                </section>
            </main>
        </div>
    </div>
</template>

<style scoped>
.viewport {
    width: 100vw;
    height: 100vh;
    overflow: hidden;
    background: var(--bg-color);
    display: flex;
    align-items: center;
    justify-content: center;
}

.screen {
    width: 2160px;
    height: 3840px;
    flex: 0 0 auto;
    padding: 48px;
    box-sizing: border-box;
    overflow: hidden;
    background: var(--bg-color);
    font-family: Inter, Arial, sans-serif;
    transform-origin: center center;
}

.layout-grid {
    margin-top: 32px;
    display: grid;
    grid-template-columns: repeat(12, 1fr);
    grid-auto-rows: 181px;
    gap: 32px;
}

.theme-default {
    --bg-color: #f0f2f6;
    --card-color: #ffffff;
    --red-color: #ff0000;
    --text-color: #212121;
}

.theme-dark {
    --bg-color: #212121;
    --card-color: #2f2f2f;
    --red-color: #ff0000;
    --text-color: #ffffff;
}

.theme-contrast {
    --bg-color: #ffffff;
    --card-color: #f0f2f6;
    --red-color: #ff0000;
    --text-color: #212121;
}
</style>
