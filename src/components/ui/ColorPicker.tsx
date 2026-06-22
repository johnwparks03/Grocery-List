const PALETTE = [
  '#6b8e3e', '#5a7a32', '#cf8b4a', '#b9743f',
  '#a86b8e', '#c8a23c', '#5b9aa0', '#5b7da6',
  '#c0573a', '#8a7a63', '#e8a87c', '#7cb5b3',
]

interface Props {
  value: string | null
  onChange: (color: string) => void
  onClose: () => void
}

export function ColorPicker({ value, onChange, onClose }: Props) {
  return (
    <div className="flex items-center gap-[6px] px-[18px] py-2 flex-wrap">
      {PALETTE.map(color => (
        <button
          key={color}
          onClick={() => { onChange(color); onClose() }}
          className="w-7 h-7 rounded-full border-2 transition-transform hover:scale-110"
          style={{
            backgroundColor: color,
            borderColor: value === color ? '#3f3325' : 'transparent',
          }}
        />
      ))}
    </div>
  )
}
