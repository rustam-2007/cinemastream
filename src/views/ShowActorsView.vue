<template>
  <main class="mx-auto min-h-screen max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
    <div class="flex items-center gap-3">
      <RouterLink
        to="/"
        class="inline-block rounded-md border border-slate-700 px-3 py-2 text-sm text-slate-200 hover:bg-slate-800"
      >
        Bosh sahifa
      </RouterLink>
      <RouterLink
        :to="`/show/${route.params.id}`"
        class="inline-block rounded-md border border-slate-700 px-3 py-2 text-sm text-slate-200 hover:bg-slate-800"
      >
        Batafsil
      </RouterLink>
    </div>

    <h1 class="mt-6 text-3xl font-bold text-white">Aktyorlar</h1>

    <section v-if="loading" class="mt-6 text-slate-300">Yuklanmoqda...</section>

    <section v-else-if="error" class="mt-6 rounded-md border border-red-400/40 bg-red-500/10 p-4 text-red-200">
      {{ error }}
    </section>

    <section v-else-if="actors.length === 0" class="mt-6 rounded-md border border-slate-700 bg-slate-900 p-4 text-slate-300">
      Aktyorlar topilmadi.
    </section>

    <section v-else class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <article
        v-for="actor in actors"
        :key="`${actor.person.id}-${actor.character.id}`"
        class="rounded-xl border border-slate-700 bg-slate-900 p-4"
      >
        <div class="flex gap-3">
          <img
            :src="actor.person.image?.medium || fallbackImage"
            :alt="actor.person.name"
            class="h-20 w-16 rounded-md object-cover"
            loading="lazy"
          />
          <div>
            <h2 class="text-base font-semibold text-white">{{ actor.person.name }}</h2>
            <p class="text-sm text-slate-300">Rol: {{ actor.character.name }}</p>
            <p class="text-xs text-slate-400">Jinsi: {{ actor.person.gender || 'N/A' }}</p>
            <p class="text-xs text-slate-400">Tug'ilgan: {{ actor.person.birthday || 'N/A' }}</p>
          </div>
        </div>
      </article>
    </section>
  </main>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import type { CastMember } from '@/types'

const route = useRoute()
const actors = ref<CastMember[]>([])
const loading = ref(true)
const error = ref('')
const fallbackImage = 'https://via.placeholder.com/180x240?text=No+Image'

onMounted(async () => {
  const id = route.params.id

  if (!id) {
    error.value = "Show ID topilmadi."
    loading.value = false
    return
  }

  try {
    const response = await fetch(`https://api.tvmaze.com/shows/${id}/cast`)

    if (!response.ok) {
      throw new Error(`Server xatolik: ${response.status}`)
    }

    actors.value = (await response.json()) as CastMember[]
  } catch {
    error.value = "Aktyorlar ma'lumotini olib bo'lmadi."
  } finally {
    loading.value = false
  }
})
</script>
