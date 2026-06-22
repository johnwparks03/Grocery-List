const CATEGORY_COLORS: Record<string, string> = {
  'Produce': '#6b8e3e',
  'Dairy': '#cf8b4a',
  'Bread/Bakery': '#b9743f',
  'Meats': '#a86b8e',
  'Pantry': '#c8a23c',
  'Frozen': '#5b9aa0',
}

const FALLBACK_COLORS = ['#6b8e3e', '#cf8b4a', '#b9743f', '#a86b8e', '#c8a23c', '#5b9aa0']

export function getCategoryColor(name: string): string {
  if (CATEGORY_COLORS[name]) return CATEGORY_COLORS[name]
  let hash = 0
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash)
  return FALLBACK_COLORS[Math.abs(hash) % FALLBACK_COLORS.length]
}

const STORE_TINTS = [
  { bg: '#eef2e3', text: '#6b8e3e' },
  { bg: '#f5ece0', text: '#cf8b4a' },
  { bg: '#e9eef4', text: '#5b7da6' },
]

export function getStoreTint(index: number) {
  return STORE_TINTS[index % STORE_TINTS.length]
}
