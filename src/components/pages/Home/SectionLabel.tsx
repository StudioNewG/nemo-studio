export default function SectionLabel({ label }: { label: string }) {
  return (
    <div className="px-5 lg:px-8">
      <p className="pb-3 text-center type-label">{label}</p>
      <div aria-hidden="true" className="h-px bg-current opacity-20" />
    </div>
  )
}
