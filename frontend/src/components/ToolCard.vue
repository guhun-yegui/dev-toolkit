<template>
  <article class="tool-card" @click="goToTool">
    <div class="card-header">
      <div class="card-icon">
        <el-icon :size="22"><component :is="tool.icon" /></el-icon>
      </div>
      <button
        class="favorite-btn"
        :class="{ active: isFav }"
        :title="isFav ? '取消收藏' : '收藏'"
        @click.stop="toggleFavorite"
      >
        <el-icon :size="16">
          <StarFilled v-if="isFav" />
          <Star v-else />
        </el-icon>
      </button>
    </div>
    <h3 class="card-title">{{ tool.name }}</h3>
    <p class="card-desc">{{ tool.description }}</p>
    <div class="card-tags">
      <span class="tool-tag">{{ categoryName }}</span>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { Star, StarFilled } from '@element-plus/icons-vue'
import { getCategoryName } from '@/data/tools'
import { useFavoritesStore } from '@/store/favorites'

const props = defineProps({
  tool: {
    type: Object,
    required: true
  }
})

const router = useRouter()
const favoritesStore = useFavoritesStore()

const categoryName = computed(() => getCategoryName(props.tool.category))
const isFav = computed(() => favoritesStore.isFavorite(props.tool.id))

function goToTool() {
  router.push(props.tool.route)
}

function toggleFavorite() {
  favoritesStore.toggleFavorite(props.tool.id)
}
</script>

<style scoped lang="scss">
.card-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: $spacing-md;
}

.card-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: $background-color-dark;
  border: 1px solid $border-color;
  border-radius: $border-radius-md;
  color: $primary-color;
}

.favorite-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: none;
  background: transparent;
  color: $text-color-muted;
  cursor: pointer;
  border-radius: $border-radius-sm;
  transition: color 0.2s;

  &:hover,
  &.active {
    color: $primary-color;
  }
}

.card-title {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: $spacing-sm;
  color: $text-color;
}

.card-desc {
  font-size: 13px;
  color: $text-color-light;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 40px;
  margin-bottom: $spacing-md;
}

.card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: $spacing-xs;
}
</style>
