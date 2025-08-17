<template>
  <div ref="refDom" class="fixed z-30 top-0 left-0 w-full h-full bg-black/70"></div>
  <div class="fixed z-30 top-0 right-0 w-96 h-full bg-white p-8 rounded-2xl"></div>
</template>

<script setup lang="ts">
import { inject, onMounted, onUnmounted, ref, type Ref } from 'vue'

const drawerOpen = inject<Ref<boolean>>('context')
console.log('drawerOpen:123123123123 ', drawerOpen)

const refDom = ref(null)

function setOpenmDrawer() {
  if (drawerOpen) {
    drawerOpen.value = false
  }
}
function handleClick(event: MouseEvent) {
  if (event.target === refDom.value) {
    console.log('click')
    setOpenmDrawer()
  }
}

onMounted(() => {
  window.addEventListener('click', handleClick)
})

onUnmounted(() => {
  window.removeEventListener('click', handleClick)
})
</script>
