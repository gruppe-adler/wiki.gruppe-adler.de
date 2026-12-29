<template>
    <button v-if="waiting" type="button" class="update-popup" @click="update">
        Neue Inhalte sind verfügbar.
    </button>
</template>

<script setup lang="ts">
import { onMounted, shallowRef } from 'vue';

const waiting = shallowRef<ServiceWorker | null>(null);

onMounted(async () => {
    if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;

    // reload all open tabs as soon as the new version took over
    if (navigator.serviceWorker.controller) {
        navigator.serviceWorker.addEventListener('controllerchange', () => window.location.reload(), { once: true });
    }

    const registration = await navigator.serviceWorker.register('/service-worker.js');

    // no controller means this is the first visit, so there is nothing to update
    const check = () => {
        if (registration.waiting && navigator.serviceWorker.controller) waiting.value = registration.waiting;
    };

    check();
    registration.addEventListener('updatefound', () => {
        registration.installing?.addEventListener('statechange', check);
    });
});

function update() {
    waiting.value?.postMessage({ type: 'SKIP_WAITING' });
}
</script>

<style scoped>
.update-popup {
    position: fixed;
    right: 1rem;
    bottom: 1rem;
    z-index: 100;
    padding: 1rem;
    border: 1px solid var(--vp-c-divider);
    border-radius: 0.5rem;
    background: var(--vp-c-bg-elv);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
}
</style>
