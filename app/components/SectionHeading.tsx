type SectionHeadingProps = {
  children: React.ReactNode
}

export default function SectionHeading({ children }: SectionHeadingProps) {
  return (
    <h2 className="text-xl font-semibold text-zinc-100 mb-8">
      {children}
    </h2>
  )
}
