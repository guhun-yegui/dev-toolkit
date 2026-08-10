<template>
  <div class="home fade-in">
    <section class="hero">
      <div class="tools-container hero-inner">
        <h1 class="hero-title">开发者工具箱</h1>
        <p class="hero-subtitle">常用开发工具合集，简洁高效，开箱即用</p>
        <div class="search-box">
          <el-icon class="search-icon"><Search /></el-icon>
          <input
            v-model="searchQuery"
            type="text"
            class="search-input"
            placeholder="搜索工具名称或描述..."
          />
        </div>
      </div>
    </section>

    <div class="tools-container main-layout">
      <ToolSidebar v-model="activeCategory" />
      <div class="content-area">
        <template v-if="filteredTools.length">
          <section v-for="group in groupedTools" :key="group.category" class="tool-section">
            <h2 class="section-title">{{ group.name }}</h2>
            <div class="tool-grid">
              <ToolCard v-for="tool in group.tools" :key="tool.id" :tool="tool" />
            </div>
          </section>
        </template>
        <el-empty v-else description="未找到匹配的工具" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Search } from '@element-plus/icons-vue'
import ToolSidebar from '@/components/ToolSidebar.vue'
import ToolCard from '@/components/ToolCard.vue'
import { tools, categories, getCategoryName } from '@/data/tools'
import { useFavoritesStore } from '@/store/favorites'

const searchQuery = ref('')
const activeCategory = ref('all')
const favoritesStore = useFavoritesStore()

const filteredTools = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  return tools.filter((tool) => {
    const matchCategory =
      activeCategory.value === 'all' ||
      (activeCategory.value === 'favorites'
        ? favoritesStore.isFavorite(tool.id)
        : tool.category === activeCategory.value)

    const matchSearch =
      !query ||
      tool.name.toLowerCase().includes(query) ||
      tool.description.toLowerCase().includes(query)

    return matchCategory && matchSearch
  })
})

const groupedTools = computed(() => {
  if (activeCategory.value !== 'all' && activeCategory.value !== 'favorites') {
    return [
      {
        category: activeCategory.value,
        name: getCategoryName(activeCategory.value),
        tools: filteredTools.value
      }
    ]
  }

  const groups = {}
  for (const tool of filteredTools.value) {
    if (!groups[tool.category]) {
      groups[tool.category] = {
        category: tool.category,
        name: getCategoryName(tool.category),
        tools: []
      }
    }
    groups[tool.category].tools.push(tool)
  }
  return Object.values(groups)
})
</script>

<style scoped lang="scss">
.hero {
  background: $background-color;
  border-bottom: 1px solid $border-color;
  padding: $spacing-xxl 0;
  margin-bottom: $spacing-lg;
}

.hero-inner {
  text-align: center;
}

.hero-title {
  font-size: 36px;
  font-weight: 700;
  color: $primary-color;
  margin-bottom: $spacing-sm;
  letter-spacing: 0.04em;
}

.hero-subtitle {
  font-size: 15px;
  color: $text-color-light;
  margin-bottom: $spacing-xl;
}

.search-box {
  position: relative;
  max-width: 560px;
  margin: 0 auto;
}

.search-icon {
  position: absolute;
  left: $spacing-md;
  top: 50%;
  transform: translateY(-50%);
  color: $text-color-muted;
  font-size: 18px;
}

.search-input {
  width: 100%;
  height: 48px;
  padding: 0 $spacing-md 0 44px;
  font-size: 15px;
  border: 2px solid $primary-color;
  border-radius: 999px;
  outline: none;
  background: $background-color;
  color: $text-color;
  transition: box-shadow 0.2s;

  &::placeholder {
    color: $text-color-muted;
  }

  &:focus {
    box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.08);
  }
}

.main-layout {
  display: flex;
  gap: $spacing-lg;
  align-items: flex-start;
}

.content-area {
  flex: 1;
  min-width: 0;
}

.tool-section {
  margin-bottom: $spacing-xl;
}

.tool-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: $spacing-md;
}

@media (max-width: 768px) {
  .main-layout {
    flex-direction: column;
  }

  .hero-title {
    font-size: 28px;
  }
}
</style>
