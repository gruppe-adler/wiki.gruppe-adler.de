<template>
    <main class="landing-page">
        <h1>
            <img src="/images/adlerkopp.png" alt="" />
            <span>Gruppe Adler Wiki</span>
        </h1>
        <button type="button" @click="openSearch">Suchen</button>
        <a href="/wiki-index.html">Index</a>
        <a href="/infrastruktur/wiki-how-to.html">Wiki How-To</a>
    </main>
</template>

<script setup lang="ts">
// the search dialog belongs to the button within the navbar
function openSearch() {
    document.querySelector<HTMLButtonElement>('.VPNavBarSearch button')?.click();
}
</script>

<style scoped>
.landing-page {
    min-height: calc(100vh - var(--vp-nav-height) - var(--vp-layout-top-height));
    padding: 1rem;
    display: grid;
    justify-content: center;
    align-content: center;
    justify-items: center;
    column-gap: 3rem;
    row-gap: 1rem;

    grid-template:
        'heading heading' auto
        'search search' auto
        'index how-to' auto / 0.5fr 0.5fr;
}

h1 {
    grid-area: heading;
    display: flex;
    align-items: center;
    column-gap: 0.25em;
    font-size: 2.2rem;
    line-height: 1.25;
}

h1 img {
    height: 1.5em;
}

button {
    grid-area: search;
    width: min(40rem, calc(100vw - 2rem));
    height: 4rem;
    padding: 0 1.2rem;
    border: 1px solid var(--vp-c-divider);
    border-radius: 2rem;
    font-size: 1.75rem;
    text-align: left;
    color: var(--vp-c-text-3);
}

button:hover {
    border-color: var(--vp-c-brand-1);
}

a {
    color: var(--vp-c-text-2);
}

a:first-of-type {
    grid-area: index;
    justify-self: flex-end;
}

a:last-of-type {
    grid-area: how-to;
    justify-self: flex-start;
}
</style>
