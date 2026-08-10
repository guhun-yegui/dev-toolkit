import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

const STORAGE_KEY = 'dev-toolkit-favorites'

function loadFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export const useFavoritesStore = defineStore('favorites', () => {
  const favoriteIds = ref(loadFavorites())

  const favoriteSet = computed(() => new Set(favoriteIds.value))

  function persist() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteIds.value))
  }

  function isFavorite(toolId) {
    return favoriteSet.value.has(toolId)
  }

  function toggleFavorite(toolId) {
    if (isFavorite(toolId)) {
      favoriteIds.value = favoriteIds.value.filter((id) => id !== toolId)
    } else {
      favoriteIds.value = [...favoriteIds.value, toolId]
    }
    persist()
  }

  return {
    favoriteIds,
    isFavorite,
    toggleFavorite
  }
})
