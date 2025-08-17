<script setup lang="ts">
import { ref } from 'vue'
import { provide } from 'vue'
import { RouterLink, RouterView } from 'vue-router'

const drawerOpen = ref<boolean>(false)
provide('context', drawerOpen)
</script>

<template>
  <RouterView />
</template>
