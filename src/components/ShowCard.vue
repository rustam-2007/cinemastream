<template>
  <article
    class="flex h-full flex-col overflow-hidden rounded-xl border border-slate-700 bg-slate-900 shadow-lg transition hover:-translate-y-1 hover:border-slate-500"
  >
    <RouterLink :to="`/show/${show.id}`" class="block">
      <img
        :src="show.image?.medium || fallbackImage"
        :alt="show.name"
        class="h-72 w-full object-cover"
        loading="lazy"
      />
    </RouterLink>

    <div class="flex flex-1 flex-col p-4">
      <RouterLink :to="`/show/${show.id}`" class="space-y-2">
        <h2 class="line-clamp-1 text-lg font-semibold">{{ show.name }}</h2>
        <p class="text-sm text-slate-400">
          {{ show.language }} • {{ show.premiered || 'N/A' }}
        </p>
        <p class="text-sm text-amber-400">⭐ {{ show.rating.average ?? 'No rating' }}</p>
        <p class="summary-clamp text-sm text-slate-300">{{ plainSummary }}</p>
      </RouterLink>

      <div class="mt-4 flex gap-2">
        <RouterLink
          :to="`/show/${show.id}`"
          class="rounded-md border border-slate-700 px-3 py-2 text-sm font-medium text-green-300 transition hover:border-slate-500 hover:bg-slate-800"
        >
          Batafsil
        </RouterLink>

        <RouterLink
          :to="`/show/${show.id}/actors`"
          class="rounded-md border border-slate-700 px-3 py-2 text-sm font-medium text-slate-100 transition hover:border-slate-500 hover:bg-slate-800"
        >
          Aktyorlar
        </RouterLink>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import type { Show } from '@/types'

const props = defineProps<{
  show: Show
}>()

const fallbackImage = 'https://via.placeholder.com/300x420?text=No+Image'

const plainSummary = computed(() => {
  const text = props.show.summary ?? 'No summary'
  return text.replace(/<[^>]*>/g, '').trim()
})
</script>

<style scoped>
.summary-clamp {
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
