<template>
  <header class="app-header">
    <div class="header-inner tools-container">
      <router-link to="/" class="brand">
        <div class="brand-icon">
          <el-icon :size="20"><Tools /></el-icon>
        </div>
        <span class="brand-name">开发者工具箱</span>
      </router-link>
      <nav class="header-nav">
        <router-link to="/" class="nav-link">首页</router-link>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { Tools } from '@element-plus/icons-vue'
</script>

<style scoped lang="scss">
.app-header {
  position: sticky;
  top: 0;
  z-index: 100;
  height: $header-height;
  background: $background-color;
  border-bottom: 1px solid $border-color;
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
}

.brand {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
}

.brand-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: $primary-color;
  color: $background-color;
  border-radius: $border-radius-sm;
}

.brand-name {
  font-size: 18px;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.header-nav {
  display: flex;
  gap: $spacing-lg;
}

.nav-link {
  font-size: 14px;
  color: $text-color-light;
  transition: color 0.2s;

  &:hover,
  &.router-link-active {
    color: $primary-color;
  }
}
</style>
