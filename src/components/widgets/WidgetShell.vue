<script setup lang="ts">
interface Props {
    class?: string;
}

defineProps<Props>();
</script>

<template>
    <div
        class="h-full w-full overflow-hidden rounded-[36px] bg-[var(--card-color)] shadow-xl"
        :class="$props.class"
    >
        <slot />
    </div>
</template>
