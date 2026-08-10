<template>
  <div class="json-formatter">
    <div class="toolbar">
      <el-button type="primary" @click="formatJson">格式化</el-button>
      <el-button @click="minifyJson">压缩</el-button>
      <el-button @click="validateJson">校验</el-button>
      <el-button @click="clearAll">清空</el-button>
      <div class="indent-control">
        <span class="label">缩进</span>
        <el-select v-model="indent" size="small" style="width: 80px">
          <el-option :value="2" label="2 空格" />
          <el-option :value="4" label="4 空格" />
          <el-option :value="'\t'" label="Tab" />
        </el-select>
      </div>
    </div>

    <el-alert
      v-if="errorMsg"
      :title="errorMsg"
      type="error"
      show-icon
      :closable="true"
      class="error-alert"
      @close="errorMsg = ''"
    />
    <el-alert
      v-if="successMsg"
      :title="successMsg"
      type="success"
      show-icon
      :closable="true"
      class="error-alert"
      @close="successMsg = ''"
    />

    <div class="editor-panels">
      <div class="panel">
        <div class="panel-header">输入</div>
        <textarea
          v-model="input"
          class="editor-textarea"
          placeholder="在此粘贴 JSON 字符串..."
          spellcheck="false"
        />
      </div>
      <div class="panel output-panel">
        <div class="panel-header output-header">
          <span class="header-title">输出</span>
          <div v-if="outputText" class="output-actions">
            <button type="button" class="action-btn" @click="copyAll">
              <el-icon><DocumentCopy /></el-icon>
              复制全部
            </button>
            <button type="button" class="action-btn" @click="copySelection">
              <el-icon><CopyDocument /></el-icon>
              复制选中
            </button>
          </div>
        </div>
        <div class="output-body">
          <JsonFoldableText v-if="outputText && !isMinified" :text="outputText" />
          <textarea
            v-else-if="outputText"
            ref="textOutputRef"
            :value="outputText"
            class="output-textarea"
            readonly
            spellcheck="false"
          />
          <div v-else class="output-placeholder">格式化结果将显示在这里...</div>
        </div>
        <div v-if="outputText" class="output-hint">
          提示：点击左侧箭头收起节点；拖选内容后点「复制选中」或按 Ctrl+C
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { DocumentCopy, CopyDocument } from '@element-plus/icons-vue'
import JsonFoldableText from './JsonFoldableText.vue'
import { copyToClipboard } from '@/utils/clipboard'

const input = ref('')
const outputText = ref('')
const parsedData = ref(null)
const isMinified = ref(false)
const errorMsg = ref('')
const successMsg = ref('')
const indent = ref(2)
const textOutputRef = ref(null)

function parseInput() {
  return JSON.parse(input.value)
}

function stringifyFormatted(data) {
  return JSON.stringify(data, null, indent.value)
}

function setOutput(parsed, text, minified = false) {
  parsedData.value = parsed
  outputText.value = text
  isMinified.value = minified
}

function formatJson() {
  errorMsg.value = ''
  successMsg.value = ''
  if (!input.value.trim()) {
    errorMsg.value = '请输入 JSON 内容'
    return
  }
  try {
    const parsed = parseInput()
    setOutput(parsed, stringifyFormatted(parsed), false)
    successMsg.value = '格式化成功'
  } catch (e) {
    errorMsg.value = `JSON 解析失败：${e.message}`
    parsedData.value = null
    outputText.value = ''
  }
}

function minifyJson() {
  errorMsg.value = ''
  successMsg.value = ''
  if (!input.value.trim()) {
    errorMsg.value = '请输入 JSON 内容'
    return
  }
  try {
    const parsed = parseInput()
    setOutput(parsed, JSON.stringify(parsed), true)
    successMsg.value = '压缩成功'
  } catch (e) {
    errorMsg.value = `JSON 解析失败：${e.message}`
    parsedData.value = null
    outputText.value = ''
  }
}

function validateJson() {
  errorMsg.value = ''
  successMsg.value = ''
  if (!input.value.trim()) {
    errorMsg.value = '请输入 JSON 内容'
    return
  }
  try {
    parseInput()
    successMsg.value = 'JSON 语法正确'
  } catch (e) {
    errorMsg.value = `JSON 语法错误：${e.message}`
  }
}

function clearAll() {
  input.value = ''
  parsedData.value = null
  outputText.value = ''
  isMinified.value = false
  errorMsg.value = ''
  successMsg.value = ''
}

watch(indent, () => {
  if (parsedData.value !== null && !isMinified.value) {
    outputText.value = stringifyFormatted(parsedData.value)
  }
})

async function copyAll() {
  if (!outputText.value) return
  const ok = await copyToClipboard(outputText.value)
  if (ok) {
    ElMessage.success('已复制全部 JSON')
  } else {
    ElMessage.error('复制失败，请手动选择复制')
  }
}

async function copySelection() {
  let text = ''

  if (isMinified.value && textOutputRef.value) {
    const el = textOutputRef.value
    const start = el.selectionStart
    const end = el.selectionEnd
    if (start !== end) {
      text = el.value.substring(start, end)
    }
  }

  if (!text) {
    text = window.getSelection()?.toString() ?? ''
  }

  if (!text.trim()) {
    ElMessage.warning('请先选中要复制的内容')
    return
  }

  const ok = await copyToClipboard(text)
  if (ok) {
    ElMessage.success('已复制选中内容')
  } else {
    ElMessage.error('复制失败，请使用 Ctrl+C')
  }
}
</script>

<style scoped lang="scss">
.json-formatter {
  display: flex;
  flex-direction: column;
  gap: $spacing-md;
}

.toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: $spacing-sm;
}

.indent-control {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  margin-left: auto;

  .label {
    font-size: 13px;
    color: $text-color-light;
  }
}

.error-alert {
  margin-bottom: 0;
}

.editor-panels {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: $spacing-md;
  min-height: 480px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
}

.panel {
  display: flex;
  flex-direction: column;
  border: 1px solid $border-color;
  border-radius: $border-radius-md;
  overflow: hidden;
  min-height: 420px;
}

.panel-header {
  padding: $spacing-sm $spacing-md;
  font-size: 13px;
  font-weight: 600;
  background: $background-color-dark;
  border-bottom: 1px solid $border-color;
}

.output-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: $spacing-md;
  flex-wrap: wrap;
}

.header-title {
  flex-shrink: 0;
}

.output-actions {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  flex-wrap: wrap;
}

.action-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 10px;
  font-size: 12px;
  color: $text-color-light;
  background: $background-color;
  border: 1px solid $border-color;
  border-radius: $border-radius-sm;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    color: $text-color;
    background: $background-color-dark;
    border-color: $primary-color;
  }
}

.editor-textarea {
  flex: 1;
  min-height: 420px;
  padding: $spacing-md;
  border: none;
  outline: none;
  resize: vertical;
  font-family: $font-family-mono;
  font-size: 13px;
  line-height: 1.6;
  color: $text-color;
  background: $background-color;
}

.output-panel {
  .output-body {
    flex: 1;
    min-height: 380px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
}

.output-placeholder {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: $text-color-muted;
  font-size: 14px;
  background: $surface-color;
}

.output-textarea {
  flex: 1;
  width: 100%;
  min-height: 380px;
  padding: $spacing-md;
  border: none;
  outline: none;
  resize: none;
  font-family: $font-family-mono;
  font-size: 13px;
  line-height: 1.6;
  color: $text-color;
  background: $surface-color;
  white-space: pre;
  overflow-wrap: normal;
  overflow: auto;
  user-select: text;
}

.output-hint {
  padding: $spacing-xs $spacing-md;
  font-size: 12px;
  color: $text-color-muted;
  background: $background-color-dark;
  border-top: 1px solid $border-color;
}

:deep(.el-button--primary) {
  --el-button-bg-color: #{$primary-color};
  --el-button-border-color: #{$primary-color};
  --el-button-hover-bg-color: #333;
  --el-button-hover-border-color: #333;
}
</style>
