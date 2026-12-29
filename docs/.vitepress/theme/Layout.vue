<template>
    <Layout>
        <template #not-found><NotFound /></template>
        <template #doc-footer-before><Contributors /></template>
        <template #layout-bottom><UpdatePopup /></template>
    </Layout>
</template>

<script setup lang="ts">
import DefaultTheme from 'vitepress/theme-without-fonts';
import Contributors from './components/Contributors.vue';
import NotFound from './components/NotFound.vue';
import UpdatePopup from './components/UpdatePopup.vue';

const { Layout } = DefaultTheme;
</script>
