<template>
    <a target="_blank" rel="noopener noreferrer" :href="href"><slot></slot></a>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { DOCS_BRANCH, DOCS_DIR, REPO_URL } from '../../repo';

const props = defineProps<{ link: string }>();

const href = computed(() => {
    const subLink = props.link
        .replace(/^\//, '')
        .replace(/:branch/gi, DOCS_BRANCH)
        .replace(/:dir/gi, DOCS_DIR);

    return `${REPO_URL}/${subLink}`;
});
</script>
