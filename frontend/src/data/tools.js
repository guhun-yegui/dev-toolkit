export const categories = [
  { id: 'all', name: '全部工具', icon: 'Grid' },
  { id: 'favorites', name: '我的收藏', icon: 'Star' },
  { id: 'format', name: '格式转换', icon: 'Document' },
  { id: 'encoding', name: '编码转换', icon: 'Key' },
  { id: 'developer', name: '开发工具', icon: 'Tools' }
]

export const tools = [
  {
    id: 'json-formatter',
    name: 'JSON 格式化',
    description: 'JSON 美化、压缩与语法校验，支持一键复制格式化结果。',
    category: 'format',
    route: '/tools/json-formatter',
    icon: 'Document'
  },
  {
    id: 'image-base64',
    name: '图片 Base64 转换',
    description: '图片与 Base64 字符串双向转换，支持拖拽上传与预览。',
    category: 'encoding',
    route: '/tools/image-base64',
    icon: 'Picture'
  }
]

export function getCategoryName(categoryId) {
  return categories.find((c) => c.id === categoryId)?.name ?? categoryId
}

export function getToolById(id) {
  return tools.find((t) => t.id === id)
}
