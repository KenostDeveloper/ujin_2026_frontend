<script setup lang="ts">
import { computed } from "vue";
import WidgetShell from "./WidgetShell.vue";

interface NewsItem {
    id: string;
    title: string;
    text: string;
    date: string;
    images?: string[];
}

interface Props {
    news?: NewsItem[];
}

const props = defineProps<Props>();

const stripHtml = (html: string) => {
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || "";
};

const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("ru-RU", {
        day: "numeric",
        month: "long",
    });
};

const displayedNews = computed(() => {
    return props.news?.slice(0, 3) || [];
});
</script>

<template>
    <WidgetShell>
        <div class="h-full w-full p-[48px]">
            <div class="flex h-full flex-col gap-[32px]">
                <div class="flex flex-col gap-[28px] flex-1">
                    <div
                        v-for="item in displayedNews"
                        :key="item.id"
                        class="rounded-2xl bg-[var(--bg-color)]/30 p-8"
                    >
                        <div class="flex flex-col gap-5">
                            <div class="flex items-start justify-between gap-5">
                                <div
                                    class="text-3xl font-bold text-[var(--text-color)] leading-tight"
                                >
                                    {{ item.title }}
                                </div>
                                <div
                                    class="text-xl text-[var(--text-color)]/50 whitespace-nowrap"
                                >
                                    {{ formatDate(item.date) }}
                                </div>
                            </div>
                            <div
                                class="text-2xl leading-relaxed text-[var(--text-color)]/80"
                            >
                                {{ stripHtml(item.text) }}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </WidgetShell>
</template>
