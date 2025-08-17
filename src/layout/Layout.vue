<script setup lang="ts">
import Drawer from '@/components/Drawer.vue'
import Header from '@/components/Header.vue'
import { inject, type Ref } from 'vue'

const drawerOpen = inject<Ref<boolean>>('context')
console.log('drawerOpen:eee ', drawerOpen?.value)
</script>

<template>
  <Drawer v-if="drawerOpen" />

  <div class="mt-10 max-w-[1600px] mx-auto bg-white shadow-indigo-900 shadow-lg">
    <Header />
    <div class="grid grid-cols-[300px_minmax(0,1fr)] overflow-hidden">
      <div class="border-r-2 p-10">
        LeftSide

        <ul>
          <RouterLink to="/favorite"> favorite </RouterLink>
        </ul>
      </div>
      <main class="p-10 w-full max-w-full">
        <RouterView />
      </main>
    </div>
  </div>
</template>
