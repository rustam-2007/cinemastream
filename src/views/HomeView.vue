<template>
  <main class="mx-auto min-h-screen max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <header class="mb-8">
      <h1 class="text-3xl font-bold tracking-tight text-white">CinemaStream</h1>
      <p class="mt-2 text-sm text-slate-400">TVMaze API dan seriallar ro'yxati</p>
      <div class="mt-4">
        <input
          v-model.trim="searchQuery"
          type="text"
          placeholder="Serial nomini yozing..."
          class="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-green-500"
        />
      </div>
    </header>

    <section v-if="loading" class="text-slate-300">Yuklanmoqda...</section>

    <section v-else-if="error" class="rounded-md border border-red-400/40 bg-red-500/10 p-4 text-red-200">
      {{ error }}
    </section>

    <template v-else>
      <section v-if="paginatedShows.length === 0" class="rounded-md border border-slate-700 bg-slate-900 p-4 text-slate-300">
        Hech narsa topilmadi.
      </section>

      <section class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <ShowCard v-for="show in paginatedShows" :key="show.id" :show="show" />
      </section>

      <section v-if="paginatedShows.length > 0" class="mt-8 flex flex-wrap items-center justify-center gap-2">
        <button
          class="rounded-md border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-200 transition hover:border-slate-500 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
          :disabled="currentPage === 1"
          @click="goToPage(currentPage - 1)"
        >
          Oldingi
        </button>

        <template v-for="item in visiblePages" :key="item.key">
          <span
            v-if="item.type === 'ellipsis'"
            class="px-1 text-slate-500"
          >
            ...
          </span>
          <button
            v-else
            class="min-w-10 rounded-md border px-3 py-2 text-sm transition"
            :class="item.value === currentPage ? 'border-green-500 bg-green-500/20 font-semibold text-green-300' : 'border-slate-700 bg-slate-900 text-slate-200 hover:border-slate-500 hover:bg-slate-800'"
            @click="goToPage(item.value)"
          >
            {{ item.value }}
          </button>
        </template>

        <button
          class="rounded-md border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-200 transition hover:border-slate-500 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
          :disabled="currentPage === totalPages"
          @click="goToPage(currentPage + 1)"
        >
          Keyingi
        </button>
      </section>
    </template>
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import ShowCard from '@/components/ShowCard.vue'
import type { Show } from '@/types'

interface SearchShowItem {
  show: Show
}

const shows = ref<Show[]>([])
const loading = ref(true)
const error = ref('')
const currentPage = ref(1)
const itemsPerPage = 10
const searchQuery = ref('')
let debounceTimer: ReturnType<typeof setTimeout> | undefined
let activeRequest = 0

const totalPages = computed(() => Math.max(1, Math.ceil(shows.value.length / itemsPerPage)))

const paginatedShows = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return shows.value.slice(start, end)
})

type VisiblePageItem =
  | { type: 'page'; value: number; key: string }
  | { type: 'ellipsis'; key: string }

const visiblePages = computed<VisiblePageItem[]>(() => {
  const pages = new Set<number>([1, totalPages.value, currentPage.value, currentPage.value - 1, currentPage.value + 1])
  const sortedPages = Array.from(pages).filter((page) => page >= 1 && page <= totalPages.value).sort((a, b) => a - b)
  const items: VisiblePageItem[] = []

  sortedPages.forEach((page, index) => {
    const previous = sortedPages[index - 1]
    if (index > 0 && previous && page - previous > 1) {
      items.push({ type: 'ellipsis', key: `ellipsis-${previous}-${page}` })
    }

    items.push({ type: 'page', value: page, key: `page-${page}` })
  })

  return items
})

const goToPage = (page: number) => {
  if (page < 1 || page > totalPages.value) {
    return
  }

  currentPage.value = page
}

const fetchShows = async (query: string) => {
  const requestId = ++activeRequest
  loading.value = true
  error.value = ''

  try {
    const endpoint = query
      ? `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`
      : 'https://api.tvmaze.com/shows'

    const response = await fetch(endpoint)
    if (!response.ok) {
      throw new Error(`Server xatolik: ${response.status}`)
    }

    const data = await response.json()
    if (requestId !== activeRequest) {
      return
    }

    shows.value = query
      ? (data as SearchShowItem[]).map((item) => item.show)
      : (data as Show[])
    currentPage.value = 1
  } catch {
    if (requestId === activeRequest) {
      error.value = 'Ma’lumotni olib bo‘lmadi. Qayta urinib ko‘ring.'
      shows.value = []
    }
  } finally {
    if (requestId === activeRequest) {
      loading.value = false
    }
  }
}

watch(searchQuery, (value) => {
  if (debounceTimer) {
    clearTimeout(debounceTimer)
  }

  debounceTimer = setTimeout(() => {
    void fetchShows(value)
  }, 400)
})

onMounted(() => {
  void fetchShows('')
})
</script>
