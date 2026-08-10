<template>
  <div class="image-base64">
    <el-tabs v-model="activeTab" class="tabs">
      <el-tab-pane label="图片 → Base64" name="toBase64">
        <div class="tab-content">
          <div
            class="drop-zone"
            :class="{ dragging: isDragging, 'has-image': previewUrl }"
            @dragover.prevent="isDragging = true"
            @dragleave.prevent="isDragging = false"
            @drop.prevent="handleDrop"
            @click="triggerFileInput"
          >
            <input
              ref="fileInputRef"
              type="file"
              accept="image/*"
              hidden
              @change="handleFileSelect"
            />
            <template v-if="previewUrl">
              <img :src="previewUrl" alt="预览" class="preview-image" />
              <p class="file-name">{{ fileName }}</p>
            </template>
            <template v-else>
              <el-icon :size="40"><UploadFilled /></el-icon>
              <p>点击或拖拽图片到此处</p>
              <p class="hint">支持 JPG、PNG、GIF、WebP 等常见格式</p>
            </template>
          </div>

          <div class="options">
            <el-checkbox v-model="includePrefix">包含 Data URL 前缀</el-checkbox>
            <el-button type="primary" :disabled="!selectedFile" @click="convertToBase64">
              转换为 Base64
            </el-button>
          </div>

          <div class="result-panel">
            <div class="panel-header">
              <span>Base64 结果</span>
              <el-button size="small" :disabled="!base64Output" @click="copyText(base64Output)">
                复制
              </el-button>
            </div>
            <textarea
              v-model="base64Output"
              class="result-textarea"
              placeholder="转换结果将显示在这里..."
              spellcheck="false"
            />
          </div>
        </div>
      </el-tab-pane>

      <el-tab-pane label="Base64 → 图片" name="toImage">
        <div class="tab-content">
          <div class="result-panel">
            <div class="panel-header">
              <span>Base64 输入</span>
              <el-button size="small" @click="base64Input = ''">清空</el-button>
            </div>
            <textarea
              v-model="base64Input"
              class="result-textarea input-area"
              placeholder="粘贴 Base64 字符串或 Data URL..."
              spellcheck="false"
            />
          </div>

          <div class="options">
            <el-button type="primary" :disabled="!base64Input.trim()" @click="convertToImage">
              转换为图片
            </el-button>
          </div>

          <el-alert
            v-if="decodeError"
            :title="decodeError"
            type="error"
            show-icon
            closable
            @close="decodeError = ''"
          />

          <div v-if="decodedImageUrl" class="preview-result">
            <div class="panel-header">
              <span>图片预览</span>
              <el-button size="small" @click="downloadImage">下载图片</el-button>
            </div>
            <img :src="decodedImageUrl" alt="解码预览" class="decoded-image" />
          </div>
        </div>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { UploadFilled } from '@element-plus/icons-vue'

const activeTab = ref('toBase64')
const fileInputRef = ref(null)
const selectedFile = ref(null)
const previewUrl = ref('')
const fileName = ref('')
const base64Output = ref('')
const base64Input = ref('')
const decodedImageUrl = ref('')
const decodeError = ref('')
const includePrefix = ref(true)
const isDragging = ref(false)

function triggerFileInput() {
  fileInputRef.value?.click()
}

function setFile(file) {
  if (!file || !file.type.startsWith('image/')) {
    ElMessage.warning('请选择有效的图片文件')
    return
  }
  selectedFile.value = file
  fileName.value = file.name
  if (previewUrl.value) URL.revokeObjectURL(previewUrl.value)
  previewUrl.value = URL.createObjectURL(file)
  base64Output.value = ''
}

function handleFileSelect(e) {
  const file = e.target.files?.[0]
  setFile(file)
  e.target.value = ''
}

function handleDrop(e) {
  isDragging.value = false
  const file = e.dataTransfer.files?.[0]
  setFile(file)
}

function convertToBase64() {
  if (!selectedFile.value) return
  const reader = new FileReader()
  reader.onload = () => {
    let result = reader.result
    if (!includePrefix.value && typeof result === 'string') {
      const commaIndex = result.indexOf(',')
      result = commaIndex >= 0 ? result.slice(commaIndex + 1) : result
    }
    base64Output.value = result
    ElMessage.success('转换成功')
  }
  reader.onerror = () => ElMessage.error('读取文件失败')
  reader.readAsDataURL(selectedFile.value)
}

function normalizeBase64Input(raw) {
  const trimmed = raw.trim()
  if (trimmed.startsWith('data:')) return trimmed
  return `data:image/png;base64,${trimmed.replace(/\s/g, '')}`
}

function convertToImage() {
  decodeError.value = ''
  decodedImageUrl.value = ''
  const src = normalizeBase64Input(base64Input.value)
  const img = new Image()
  img.onload = () => {
    decodedImageUrl.value = src
    ElMessage.success('解码成功')
  }
  img.onerror = () => {
    decodeError.value = 'Base64 解码失败，请检查输入内容是否有效'
  }
  img.src = src
}

async function copyText(text) {
  if (!text) return
  try {
    await navigator.clipboard.writeText(text)
    ElMessage.success('已复制到剪贴板')
  } catch {
    ElMessage.error('复制失败')
  }
}

function downloadImage() {
  if (!decodedImageUrl.value) return
  const link = document.createElement('a')
  link.href = decodedImageUrl.value
  link.download = `image-${Date.now()}.png`
  link.click()
}
</script>

<style scoped lang="scss">
.image-base64 {
  .tabs {
    :deep(.el-tabs__item.is-active) {
      color: $primary-color;
    }
    :deep(.el-tabs__active-bar) {
      background-color: $primary-color;
    }
  }
}

.tab-content {
  display: flex;
  flex-direction: column;
  gap: $spacing-md;
  padding-top: $spacing-md;
}

.drop-zone {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 200px;
  padding: $spacing-xl;
  border: 2px dashed $border-color;
  border-radius: $border-radius-lg;
  background: $surface-color;
  cursor: pointer;
  transition: border-color 0.2s, background 0.2s;
  color: $text-color-light;

  &:hover,
  &.dragging {
    border-color: $primary-color;
    background: $background-color-dark;
  }

  &.has-image {
    padding: $spacing-lg;
  }

  .hint {
    font-size: 12px;
    color: $text-color-muted;
    margin-top: $spacing-xs;
  }
}

.preview-image {
  max-width: 100%;
  max-height: 240px;
  object-fit: contain;
  border-radius: $border-radius-md;
}

.file-name {
  margin-top: $spacing-sm;
  font-size: 13px;
  color: $text-color-light;
}

.options {
  display: flex;
  align-items: center;
  gap: $spacing-md;
}

.result-panel,
.preview-result {
  border: 1px solid $border-color;
  border-radius: $border-radius-md;
  overflow: hidden;
}

.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: $spacing-sm $spacing-md;
  font-size: 13px;
  font-weight: 600;
  background: $background-color-dark;
  border-bottom: 1px solid $border-color;
}

.result-textarea {
  width: 100%;
  min-height: 160px;
  padding: $spacing-md;
  border: none;
  outline: none;
  resize: vertical;
  font-family: $font-family-mono;
  font-size: 12px;
  line-height: 1.5;
  color: $text-color;
  background: $background-color;

  &.input-area {
    min-height: 120px;
  }
}

.decoded-image {
  display: block;
  max-width: 100%;
  max-height: 400px;
  margin: $spacing-md auto;
  object-fit: contain;
}

:deep(.el-button--primary) {
  --el-button-bg-color: #{$primary-color};
  --el-button-border-color: #{$primary-color};
  --el-button-hover-bg-color: #333;
  --el-button-hover-border-color: #333;
}
</style>
