<template>
    <main class="page-404">
        <img src="/images/logo_404.svg" alt="" />
        <h1>404</h1>
        <blockquote>{{ msg }}</blockquote>
        <a href="/">Zurück zur Startseite.</a>
    </main>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';

const msgs = [
    'Du hast dich verlaufen.',
    'Wie bist du denn hier her gekommen?',
    'Dies ist nicht die Seite die du sehen wolltest.',
    'Du bist auf dem falschen Pfad unterwegs.',
    'XiviD ist Schuld.'
];

const msg = ref(msgs[0]);

// pick on the client only, otherwise the message would not match the pre-rendered one
onMounted(() => {
    msg.value = msgs[Math.floor(Math.random() * msgs.length)];
});
</script>
<style scoped>
.page-404 {
    min-height: calc(100vh - var(--vp-nav-height) - var(--vp-layout-top-height));
    padding: 1rem;
    display: grid;
    justify-content: center;
    align-content: center;
    align-items: center;
    row-gap: 1rem;
    column-gap: 2rem;
    grid-template:
        'logo heading' 0.5fr
        'logo quote' auto
        'logo link' 0.5fr / auto auto;

    img {
        grid-area: logo;
        height: 15rem;
    }

    h1 {
        font-size: 2.2rem;
        line-height: 1.25;
        grid-area: heading;
        align-self: flex-end;
        margin: 0;
    }

    blockquote {
        grid-area: quote;
        margin: 0;
        padding-left: 1rem;
        border-left: 0.2rem solid var(--vp-c-divider);
        color: var(--vp-c-text-2);
    }

    a {
        align-self: flex-start;
        grid-area: link;
        color: var(--vp-c-brand-1);
    }

    @media (max-width: 700px) {
        justify-items: center;
        grid-template:
            'logo' auto
            'heading' auto
            'quote' auto
            'link' auto / auto;
    }
}
</style>
