<template>
  <main class="mx-auto min-h-screen max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
    <RouterLink to="/" class="inline-block rounded-md border border-slate-700 px-3 py-2 text-sm text-slate-200 hover:bg-slate-800">
      Orqaga
    </RouterLink>

    <section v-if="loading" class="mt-6 text-slate-300">Yuklanmoqda...</section>

    <section v-else-if="error" class="mt-6 rounded-md border border-red-400/40 bg-red-500/10 p-4 text-red-200">
      {{ error }}
    </section>

    <section v-else-if="show" class="mt-6 grid gap-6 rounded-2xl border border-slate-700 bg-slate-900 p-5 md:grid-cols-[280px_1fr]">
      <img
        :src="show.image?.original || show.image?.medium || fallbackImage"
        :alt="show.name"
        class="h-auto w-full rounded-xl object-cover"
      />

      <div>
        <h1 class="text-3xl font-bold text-green-400">{{ show.name }}</h1>
        <p class="mt-3 text-slate-300">{{ cleanSummary }}</p>

        <div class="mt-6 grid gap-3 text-sm text-slate-200 sm:grid-cols-2">
          <p><span class="text-slate-400">Til:</span> {{ show.language }}</p>
          <p><span class="text-slate-400">Premyera:</span> {{ show.premiered || 'N/A' }}</p>
          <p><span class="text-slate-400">Reyting:</span> {{ show.rating.average ?? 'No rating' }}</p>
          <p><span class="text-slate-400">Janr:</span> {{ show.genres.join(', ') || 'N/A' }}</p>
          <p><span class="text-slate-400">Status:</span> {{ show.status || 'N/A' }}</p>
          <p><span class="text-slate-400">Runtime:</span> {{ show.runtime ? `${show.runtime} min` : 'N/A' }}</p>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import type { Show } from '@/types'

interface ShowDetail extends Show {
  status?: string
  runtime?: number | null
}

const route = useRoute()
const show = ref<ShowDetail | null>(null)
const loading = ref(true)
const error = ref('')
const fallbackImage = 'https://via.placeholder.com/600x800?text=No+Image'

const cleanSummary = computed(() => {
  if (!show.value?.summary) {
    return 'No summary'
  }

  return show.value.summary.replace(/<[^>]*>/g, '').trim()
})

onMounted(async () => {
  const id = route.params.id

  if (!id) {
    error.value = 'Show ID topilmadi.'
    loading.value = false
    return
  }

  try {
    const response = await fetch(`https://api.tvmaze.com/shows/${id}`)

    if (!response.ok) {
      throw new Error(`Server xatolik: ${response.status}`)
    }

    show.value = (await response.json()) as ShowDetail
  } catch {
    error.value = 'Detail ma’lumotni olib bo‘lmadi.'
  } finally {
    loading.value = false
  }
})
</script>
