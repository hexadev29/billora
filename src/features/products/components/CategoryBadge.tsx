interface Props {
  label: string
}

export default function CategoryBadge({ label }: Props) {
  return (
    <span className="
      px-3 py-1
      text-xs
      rounded-full
      bg-white/5
      border border-none
      text-white/70
    ">  
      {label}
    </span>
  )
}