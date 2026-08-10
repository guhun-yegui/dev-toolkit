<template>
  <div class="tools-container tool-view fade-in">
    <router-link to="/" class="back-link">
      <el-icon><ArrowLeft /></el-icon>
      返回首页
    </router-link>
    <div class="tool-page">
      <header class="page-header">
        <div class="page-icon">
          <el-icon :size="24"><Picture /></el-icon>
        </div>
        <div>
          <h1 class="page-title">图片 Base64 转换</h1>
          <p class="page-desc">图片与 Base64 字符串双向转换</p>
        </div>
      </header>
      <ImageBase64Widget />
    </div>
  </div>
</template>

<script setup>
import { ArrowLeft, Picture } from '@element-plus/icons-vue'
import ImageBase64Widget from '@/components/ImageBase64Widget.vue'
</script>

<style scoped lang="scss">
.tool-view {
  .back-link {
    display: inline-flex;
    align-items: center;
    gap: $spacing-xs;
    font-size: 14px;
    color: $text-color-light;
    margin-bottom: $spacing-md;
    transition: color 0.2s;

    &:hover {
      color: $primary-color;
    }
  }
}

.page-header {
  display: flex;
  align-items: center;
  gap: $spacing-md;
  margin-bottom: $spacing-lg;
  padding-bottom: $spacing-lg;
  border-bottom: 1px solid $border-color;
}

.page-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  background: $primary-color;
  color: $background-color;
  border-radius: $border-radius-md;
}

.page-title {
  font-size: 22px;
  font-weight: 600;
}

.page-desc {
  font-size: 14px;
  color: $text-color-light;
  margin-top: 2px;
}
</style>
