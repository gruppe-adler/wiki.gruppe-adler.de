<template>
    <p v-if="contributors.length > 0 && frontmatter.contributors !== false" class="contributors">
        Bearbeiter: {{ contributors.join(', ') }}
    </p>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useData } from 'vitepress';

const { page, frontmatter } = useData();
const contributors = computed(() => (page.value as { contributors?: string[] }).contributors ?? []);
</script>

<style scoped>
.contributors {
    margin-bottom: 1rem;
    font-size: 14px;
    color: var(--vp-c-text-2);
}
</style>
