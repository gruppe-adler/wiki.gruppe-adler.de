---
sidebar: false
aside: false
editLink: false
contributors: false
lastUpdated: false
prev: false
next: false
---
<script setup>
import { data as pages } from './.vitepress/pages.data';
</script>

# 📑 Index

<h4 v-for="{ title, link } in pages" :key="link"><a :href="link">{{ title }}</a></h4>
