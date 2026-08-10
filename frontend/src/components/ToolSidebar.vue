<template>
  <aside class="sidebar">
    <h3 class="sidebar-title">分类导航</h3>
    <ul class="category-list">
      <li
        v-for="cat in categories"
        :key="cat.id"
        class="category-item"
        :class="{ active: modelValue === cat.id }"
        @click="$emit('update:modelValue', cat.id)"
      >
        <el-icon :size="16"><component :is="cat.icon" /></el-icon>
        <span>{{ cat.name }}</span>
      </li>
    </ul>
  </aside>
</template>

<script setup>
import { categories } from '@/data/tools'

defineProps({
  modelValue: {
    type: String,
    default: 'all'
  }
})

defineEmits(['update:modelValue'])
</script>

<style scoped lang="scss">
.sidebar {
  width: $sidebar-width;
  flex-shrink: 0;
  background: $background-color;
  border: 1px solid $border-color;
  border-radius: $border-radius-lg;
  padding: $spacing-lg $spacing-md;
  position: sticky;
  top: calc(#{$header-height} + #{$spacing-lg});
  max-height: calc(100vh - #{$header-height} - #{$spacing-xl});
  overflow-y: auto;
}

.sidebar-title {
  font-size: 14px;
  font-weight: 600;
  color: $text-color;
  margin-bottom: $spacing-md;
  padding-bottom: $spacing-sm;
  border-bottom: 1px solid $border-color;
}

.category-list {
  list-style: none;
}

.category-item {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  padding: $spacing-sm $spacing-md;
  font-size: 14px;
  color: $text-color-light;
  border-radius: $border-radius-md;
  cursor: pointer;
  transition: all 0.2s;
  margin-bottom: 2px;

  &:hover {
    background: $background-color-dark;
    color: $text-color;
  }

  &.active {
    background: $primary-color;
    color: $background-color;
  }
}
</style>
