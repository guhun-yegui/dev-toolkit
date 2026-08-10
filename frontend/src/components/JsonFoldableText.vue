<template>
  <div ref="containerRef" class="json-foldable-text">
    <div v-if="regions.length" class="fold-toolbar">
      <button type="button" class="fold-action" @click="expandAll">全部展开</button>
      <button type="button" class="fold-action" @click="collapseAll">全部收起</button>
    </div>
    <div class="fold-body">
      <div class="fold-content">
        <div v-for="item in displayItems" :key="item.lineIndex" class="code-line">
          <div class="gutter">
            <button
              v-if="item.region"
              type="button"
              class="fold-btn"
              :aria-label="item.collapsed ? '展开' : '收起'"
              @click="toggleFold(item.region.id)"
            >
              {{ item.collapsed ? '▶' : '▼' }}
            </button>
          </div>
          <pre class="code-text">{{ item.text }}</pre>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { findFoldRegions, buildDisplayItems } from '@/utils/jsonFold'

const props = defineProps({
  text: {
    type: String,
    default: ''
  }
})

const containerRef = ref(null)
const collapsedIds = ref([])

const lines = computed(() => (props.text ? props.text.split('\n') : []))
const regions = computed(() => findFoldRegions(props.text))

const displayItems = computed(() =>
  buildDisplayItems(lines.value, regions.value, collapsedIds.value)
)

watch(
  () => props.text,
  () => {
    collapsedIds.value = []
  }
)

function toggleFold(id) {
  const set = new Set(collapsedIds.value)
  if (set.has(id)) {
    set.delete(id)
  } else {
    set.add(id)
  }
  collapsedIds.value = [...set]
}

function expandAll() {
  collapsedIds.value = []
}

function collapseAll() {
  collapsedIds.value = regions.value.map((r) => r.id)
}

defineExpose({
  containerRef
})
</script>

<style scoped lang="scss">
.json-foldable-text {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
  background: $surface-color;
}

.fold-toolbar {
  display: flex;
  gap: $spacing-sm;
  padding: $spacing-sm $spacing-md;
  border-bottom: 1px solid $border-color;
  background: $background-color;
  flex-shrink: 0;
}

.fold-action {
  padding: 2px 10px;
  font-size: 12px;
  color: $text-color-light;
  background: transparent;
  border: 1px solid $border-color;
  border-radius: $border-radius-sm;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    color: $text-color;
    border-color: $primary-color;
  }
}

.fold-body {
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding: $spacing-md 0;
  user-select: text;
}

.fold-content {
  min-width: 100%;
  width: max-content;
}

.code-line {
  display: flex;
  align-items: flex-start;
  min-height: 22px;
  min-width: 100%;
  width: max-content;
  line-height: 1.6;

  &:hover .gutter {
    background: rgba(0, 0, 0, 0.03);
  }
}

.gutter {
  flex-shrink: 0;
  width: 28px;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 1px;
  user-select: none;
  position: sticky;
  left: 0;
  z-index: 1;
  background: $surface-color;
}

.fold-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  padding: 0;
  border: none;
  background: transparent;
  color: $text-color-muted;
  font-size: 10px;
  line-height: 1;
  cursor: pointer;
  border-radius: 2px;

  &:hover {
    color: $text-color;
    background: rgba(0, 0, 0, 0.06);
  }
}

.code-text {
  margin: 0;
  padding: 0 $spacing-md 0 0;
  font-family: $font-family-mono;
  font-size: 13px;
  color: $text-color;
  white-space: pre;
  overflow: visible;
  background: transparent;
  border: none;
}
</style>
